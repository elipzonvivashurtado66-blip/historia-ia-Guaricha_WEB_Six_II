# ============================================================
#  ALGORITMO ISAAC — Análisis Sintáctico-Semántico Completo
#  Sistema de comprensión de lenguaje natural para problemas
#  de física (basado en el sistema ISAAC original).
#
#  Módulos integrados:
#    1. AnalizarFraseNominal  (sustantivo común, nombre propio,
#                              medición, pronombre posesivo)
#    2. AnalizarPronombre     (emparejamiento de referente)
#    3. AnalizarGrupoVerbal   (programa VG — auxiliares, voz)
#    4. AnalizarFraseVerbal   (programa VP — VP completa)
#    5. AnalizarFrasePreposi  (PP con semántica diferida)
#    6. AnalizarClausula      (CLAUSE / QCLAUSE)
#    7. IdentificarReferente  (IDRFNT — pronombres y correferencia)
#    8. EjecutarSemanticaVP   (EXVBSEM — driver semántico)
#
#  Convenciones PseInt:
#    - A ← A ++ [B]   →  AgregarModificador(A, B)
#    - COPY(*)        →  ObtenerTokenActual()
#    - MAKENP(WD)     →  CrearTokenFN(WD)
#    - MAKETOK(T, NP) →  CrearToken(T, "NP")
#    - NPAPP(NAME)    →  UnirConAposicion(NAME)
#    - PRONMATCH(*)   →  EmparejarPronombre()
#    - IDRFNT         →  IdentificarReferente(TOK)
# ============================================================

# ------------------------------------------------------------
#  TIPOS DE DATOS (estructuras auxiliares simuladas en PseInt)
# ------------------------------------------------------------
# Token: cadena con atributos DET, QTY, NBR, SFRAME, RFNT, etc.
# Lista/MODS: lista de modificadores (pares tipo-valor)
# Los subalgoritmos se modelan como Funciones y Procedimientos.
# ------------------------------------------------------------

# ============================================================
#  IMPORTS Y CONFIGURACIÓN INICIAL
# ============================================================

from typing import Optional, List, Dict, Any, Union
from dataclasses import dataclass, field
from enum import Enum, IntEnum, auto  # ✅ CORREGIDO: IntEnum para comparaciones
from collections import defaultdict
import time
import sys
import json
import os
import traceback
from datetime import datetime

# Forzar UTF-8 en Windows para emojis
if sys.platform == "win32":
    os.system("chcp 65001 >nul 2>&1")
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stdin.reconfigure(encoding='utf-8')
    except:
        pass

# ============================================================
#  SISTEMA DE COLORES (sin cambios estructurales)
# ============================================================

class Colores:
    NEGRO = "\033[30m"; ROJO = "\033[31m"; VERDE = "\033[32m"
    AMARILLO = "\033[33m"; AZUL = "\033[34m"; MAGENTA = "\033[35m"
    CYAN = "\033[36m"; BLANCO = "\033[37m"; GRIS = "\033[90m"
    ROJO_B = "\033[91m"; VERDE_B = "\033[92m"; AMARILLO_B = "\033[93m"
    AZUL_B = "\033[94m"; MAGENTA_B = "\033[95m"; CYAN_B = "\033[96m"; BLANCO_B = "\033[97m"
    NEGRITA = "\033[1m"; SUBRAYADO = "\033[4m"; RESET = "\033[0m"
    
    @classmethod
    def soporta_colores(cls):
        return sys.platform != "win32" or os.environ.get("ANSICON")
    
    @classmethod
    def colorear(cls, texto: str, color: str, estilo: str = "") -> str:
        if cls.soporta_colores():
            return f"{estilo}{color}{texto}{cls.RESET}"
        return texto
    
    @classmethod
    def titulo(cls, t): return cls.colorear(t, cls.CYAN_B, cls.NEGRITA)
    @classmethod
    def exito(cls, t): return cls.colorear(t, cls.VERDE_B)
    @classmethod
    def error(cls, t): return cls.colorear(t, cls.ROJO_B)
    @classmethod
    def advertencia(cls, t): return cls.colorear(t, cls.AMARILLO_B)
    @classmethod
    def info(cls, t): return cls.colorear(t, cls.AZUL_B)
    @classmethod
    def gris(cls, t): return cls.colorear(t, cls.GRIS)

# ============================================================
#  ENUMS DE CONTROL (CORREGIDO: IntEnum para NivelLog)
# ============================================================

class ModoEjecucion(Enum):
    AUTO = "auto"
    PASO_A_PASO = "paso"
    DETALLADO = "detallado"
    DEPURACION = "depuracion"
    SALIR = "salir"

# ✅ CORRECCIÓN CRÍTICA: IntEnum permite >=, <, == sin TypeError
class NivelLog(IntEnum):
    NONE = 0
    ERROR = 1
    INFO = 2
    DEBUG = 3

class TipoClausa(Enum):
    DECLARATIVA = "declarativa"
    INTERROGATIVA = "interrogativa"
    IMPERATIVA = "imperativa"
    EXCLAMATIVA = "exclamativa"
    DESCONOCIDA = "desconocida"
    def emoji(self): 
        return {"declarativa":"📄","interrogativa":"❓","imperativa":"➡️","exclamativa":"❗"}.get(self.value,"❓")

class ClaseSemantica(Enum):
    PERSON = "PERSON"; PHYSOB = "PHYSOB"; LOCNAME = "LOCNAME"
    ATTRNAME = "ATTRNAME"; MEASU = "MEASU"; EVENT = "EVENT"; UNKNOWN = "UNKNOWN"
    def descripcion(self):
        return {"PERSON":"👤 Persona","PHYSOB":"📦 Objeto físico","LOCNAME":"📍 Ubicación",
                "ATTRNAME":"🏷️ Atributo","MEASU":"📏 Medición"}.get(self.value,"❓ Desconocido")

# ============================================================
#  CONFIGURACIÓN (CORREGIDO: clase normal, NO @dataclass)
# ============================================================

class Config:
    """Configuración global - clase estándar para evitar errores con field()"""
    modo: ModoEjecucion = ModoEjecucion.AUTO
    pausa_por_defecto: float = 0.3
    pausa_interactiva: bool = True
    mostrar_estado: bool = True
    mostrar_tokens: bool = True
    mostrar_semantica: bool = True
    mostrar_arbol: bool = True
    mostrar_colores: bool = True
    nivel_log: NivelLog = NivelLog.INFO  # ✅ Ahora es IntEnum
    historial: List[Dict[str, Any]] = []  # ✅ Inicialización directa, no field()
    breakpoints: List[str] = []
    estadisticas: Dict[str, int] = defaultdict(int)
    analisis_actual: Optional[Dict[str, Any]] = None
    token_counter: int = 0
    idioma_ayuda: str = "es"
    exportar_automatico: bool = False
    ruta_exportacion: str = "./isaac_exports"
    
    @classmethod
    def reset(cls):
        cls.modo = ModoEjecucion.AUTO
        cls.pausa_por_defecto = 0.3
        cls.mostrar_estado = True
        cls.mostrar_tokens = True
        cls.mostrar_semantica = True
        cls.historial = []  # ✅ .clear() funciona en lista real
        cls.breakpoints = []
        cls.estadisticas = defaultdict(int)
        cls.analisis_actual = None
        cls.token_counter = 0
        cls.nivel_log = NivelLog.INFO
    
    @classmethod
    def pausar(cls, mensaje: str = "", fuerza: bool = False):
        if mensaje and cls.mostrar_estado:
            print(f"\n  ⏸ {Colores.info(mensaje)}")
        if cls.modo in [ModoEjecucion.PASO_A_PASO, ModoEjecucion.DETALLADO, ModoEjecucion.DEPURACION] or fuerza:
            if cls.pausa_interactiva:
                input(f"\n  {Colores.colorear('[ENTER]', Colores.AZUL)} para continuar... ")
        elif cls.modo == ModoEjecucion.AUTO:
            time.sleep(cls.pausa_por_defecto)
    
    @classmethod
    def log(cls, mensaje: str, nivel: str = "INFO", funcion: str = "", 
            extra: Optional[Dict] = None, fuerza: bool = False):
        # ✅ Usar .value para comparación segura con IntEnum
        niveles_map = {"DEBUG": 3, "INFO": 2, "WARN": 2, "ERROR": 1, "SEM": 2, "SYN": 2}
        if niveles_map.get(nivel, 0) > cls.nivel_log.value and not fuerza:
            return
        
        timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]
        entrada_log = {
            "timestamp": timestamp, "nivel": nivel, "mensaje": mensaje,
            "funcion": funcion, "extra": extra or {}, "modo": cls.modo.value
        }
        cls.historial.append(entrada_log)
        cls.estadisticas[f"log_{nivel.lower()}"] += 1
        
        if cls.mostrar_estado or fuerza:
            prefijos = {"INFO":("ℹ",Colores.AZUL),"WARN":("⚠",Colores.AMARILLO),
                       "ERROR":("❌",Colores.ROJO),"SEM":("🔍",Colores.MAGENTA),
                       "SYN":("📝",Colores.CYAN),"DEBUG":("🐛",Colores.GRIS)}
            icono, color = prefijos.get(nivel, ("•", Colores.BLANCO))
            linea = f"[{timestamp}][{nivel}]"
            if funcion and cls.nivel_log.value >= NivelLog.DEBUG.value:  # ✅ .value en ambos lados
                linea += f"[{funcion}]"
            linea += f" {mensaje}"
            if extra and cls.modo == ModoEjecucion.DEPURACION:
                linea += f" | {extra}"
            if cls.mostrar_colores:
                print(f"  {Colores.colorear(icono, color)} {Colores.colorear(linea, color)}")
            else:
                print(f"  {icono} {linea}")
    
    @classmethod
    def incrementar_token(cls) -> int:
        cls.token_counter += 1
        cls.estadisticas["tokens_creados"] += 1
        return cls.token_counter
    
    @classmethod
    def registrar_breakpoint(cls, nombre_funcion: str):
        if nombre_funcion not in cls.breakpoints:
            cls.breakpoints.append(nombre_funcion)
            cls.log(f"Breakpoint agregado: {nombre_funcion}", "DEBUG")
    
    @classmethod
    def verificar_breakpoint(cls, nombre_funcion: str) -> bool:
        return (cls.modo == ModoEjecucion.DEPURACION and nombre_funcion in cls.breakpoints)
    
    @classmethod
    def exportar_estado(cls, formato: str = "json") -> Optional[str]:
        try:
            if not os.path.exists(cls.ruta_exportacion):
                os.makedirs(cls.ruta_exportacion)
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            archivo = os.path.join(cls.ruta_exportacion, f"isaac_{timestamp}.{formato}")
            datos = {
                "configuracion": {"modo": cls.modo.value, "nivel_log": cls.nivel_log.value},
                "estadisticas": dict(cls.estadisticas),
                "historial_reciente": cls.historial[-100:],
                "analisis_actual": cls.analisis_actual,
                "metadata": {"exportado_en": timestamp, "version": "1.0-corregida-completa"}
            }
            with open(archivo, "w", encoding="utf-8") as f:
                json.dump(datos, f, indent=2, ensure_ascii=False)
            cls.log(f"Estado exportado a: {archivo}", "INFO", "exportar_estado")
            return archivo
        except Exception as e:
            cls.log(f"Error al exportar: {e}", "ERROR", "exportar_estado")
            return None

# ============================================================
#  SISTEMA DE ANIMACIONES
# ============================================================

class Animaciones:
    @staticmethod
    def barra_progreso(procentaje: float, ancho: int = 40, caracter: str = "█"):
        completado = int(ancho * procentaje / 100)
        return f"[{caracter * completado}{'░' * (ancho - completado)}] {procentaje:.1f}%"
    
    @staticmethod
    def spinner(mensaje: str, iteracion: int):
        frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]
        return f"{frames[iteracion % len(frames)]} {mensaje}"

# ============================================================
#  TOKEN (CORREGIDO: self.atributos con punto)
# ============================================================

@dataclass
class Token:
    """Estructura que representa un token con sus atributos."""
    valor: str
    tipo: str = "NP"
    # ✅ CORREGIDO: field() está bien aquí porque Token SÍ es @dataclass
    atributos: Dict[str, Any] = field(default_factory=dict)
    modificadores: List[Dict[str, str]] = field(default_factory=list)
    id_token: int = 0
    creado_en: str = ""
    funcion_origen: str = ""
    padre_id: Optional[int] = None
    hijos_ids: List[int] = field(default_factory=list)
    posicion_entrada: Optional[int] = None
    procesado: bool = False
    errores: List[str] = field(default_factory=list)
    notas: List[str] = field(default_factory=list)
    
    def __post_init__(self):
        if self.id_token == 0:
            self.id_token = Config.incrementar_token()
        if not self.creado_en:
            self.creado_en = datetime.now().strftime("%H:%M:%S")
    
    # ✅ CORRECCIÓN CRÍTICA: self.atributos (con punto), no "self atributos"
    def obtener_atributo(self, attr: str, default: Any = None) -> Any:
        return self.atributos.get(attr, default)  # ✅ self.atributos, no self atributos
    
    def asignar_atributo(self, attr: str, valor: Any, origen: str = "") -> 'Token':
        self.atributos[attr] = valor  # ✅ self.atributos
        if Config.mostrar_tokens and Config.nivel_log.value >= NivelLog.INFO.value:
            origen_str = f" [{origen}]" if origen else ""
            Config.log(f"{self.valor}.{attr} ← {valor}{origen_str}", "SYN")
        return self
    
    def agregar_modificador(self, tipo: str, valor: str, origen: str = "") -> 'Token':
        mod = {"tipo": tipo, "valor": valor, "origen": origen}
        self.modificadores.append(mod)
        if Config.mostrar_tokens:
            Config.log(f"+ Mod: ({tipo} {valor})", "SYN", extra={"token": self.valor})
        return self
    
    def agregar_hijo(self, hijo_token: 'Token') -> 'Token':
        self.hijos_ids.append(hijo_token.id_token)
        hijo_token.padre_id = self.id_token
        return self
    
    def to_dict(self) -> Dict:
        return {
            "id": self.id_token, "valor": self.valor, "tipo": self.tipo,
            "atributos": self.atributos, "modificadores": self.modificadores,
            "trazabilidad": {"creado_en": self.creado_en, "funcion_origen": self.funcion_origen,
                           "padre_id": self.padre_id, "hijos_ids": self.hijos_ids,
                           "posicion": self.posicion_entrada},
            "estado": {"procesado": self.procesado, "errores": self.errores, "notas": self.notas}
        }
    
    def to_tree_node(self, indent: int = 0, es_ultimo: bool = True) -> str:
        prefix = "  " * indent + ("└─ " if indent > 0 and es_ultimo else "├─ ")
        if indent == 0: prefix = ""
        colores_tipo = {"NP": Colores.VERDE, "VP": Colores.AZUL, "PP": Colores.MAGENTA, "Q-NP": Colores.AMARILLO}
        color = colores_tipo.get(self.tipo, Colores.BLANCO)
        linea = f"{prefix}{Colores.colorear(self.valor, color)} {Colores.gris(f'[{self.tipo}]')}"
        if self.atributos:
            attrs = ", ".join(f"{k}={v}" for k, v in list(self.atributos.items())[:2])
            if len(self.atributos) > 2: attrs += "..."
            linea += f" {Colores.gris(f'{{{attrs}}}')}"
        resultado = [linea]
        hijos = [h for h in _registro_tokens.values() if h.padre_id == self.id_token]
        for i, hijo in enumerate(hijos):
            resultado.append(hijo.to_tree_node(indent + 1, i == len(hijos) - 1))
        return "\n".join(resultado)
    
    def inspeccionar(self) -> str:
        lineas = [f"\n{Colores.titulo(f'🔍 INSPECCIÓN TOKEN #{self.id_token}')}",
                  f"  Valor: {self.valor}", f"  Tipo: {self.tipo}",
                  f"  Creado: {self.creado_en} en [{self.funcion_origen or 'desconocido'}]"]
        if self.atributos:
            lineas.append("  Atributos:")
            for k, v in self.atributos.items():
                lineas.append(f"    • {k}: {Colores.info(str(v))}")
        if self.modificadores:
            lineas.append("  Modificadores:")
            for mod in self.modificadores:
                lineas.append(f"    • ({mod['tipo']} {mod['valor']})")
        if self.errores:
            lineas.append(f"  {Colores.error(f'⚠ Errores: {self.errores}')}")
        if self.notas:
            lineas.append(f"  Notas: {self.notas}")
        return "\n".join(lineas)
    
    def __str__(self) -> str:
        attrs = f":{self.atributos}" if self.atributos and Config.nivel_log.value >= NivelLog.DEBUG.value else ""
        return f"{Colores.colorear(self.valor, Colores.VERDE_B)}{Colores.gris(f'[{self.tipo}{attrs}]')}"
    
    def __repr__(self) -> str:
        return f"Token#{self.id_token}({self.tipo}:{self.valor})"

# Registro global de tokens
_registro_tokens: Dict[int, Token] = {}

# ============================================================
#  INTERFAZ DE USUARIO (sin cambios estructurales, solo llamadas corregidas)
# ============================================================

def limpiar_pantalla():
    os.system("cls" if os.name == "nt" else "clear")

def mostrar_banner():
    if not Config.mostrar_estado:
        return
    banner = [
        "╔" + "═" * 58 + "╗",
        "║" + " " * 10 + Colores.titulo("🧠 ISAAC — Sistema de Comprensión") + " " * 9 + "║",
        "║" + " " * 12 + Colores.info("Análisis Sintáctico-Semántico") + " " * 13 + "║",
        "║" + " " * 18 + Colores.gris("Versión Python Interactiva 1.0-corregida") + " " * 12 + "║",
        "╚" + "═" * 58 + "╝"
    ]
    print()
    for linea in banner:
        print(linea)
        time.sleep(0.03)
    print()

def mostrar_menu_principal():
    if Config.mostrar_colores:
        print(Colores.titulo("\n📋 MENÚ PRINCIPAL"))
        print(Colores.gris("─" * 60))
    else:
        print("\n📋 MENÚ PRINCIPAL")
        print("─" * 60)
    
    opciones = [
        ("1", "🔍", "Analizar nueva oración", "Ingresa texto para análisis sintáctico-semántico"),
        ("2", "⚙️", "Configurar modo de ejecución", "AUTO / PASO / DETALLADO / DEPURACIÓN"),
        ("3", "🌳", "Ver árbol sintáctico actual", "Visualiza estructura de tokens procesados"),
        ("4", "📊", "Ver estado del modelo", "Objetos, relaciones y estadísticas"),
        ("5", "📜", "Navegar historial", "Busca y filtra logs de operaciones"),
        ("6", "💾", "Exportar resultados", "Guarda análisis en JSON"),
        ("7", "❓", "Ayuda contextual", "Ejemplos, comandos y referencia rápida"),
        ("8", "🐛", "Modo depuración", "Configura breakpoints y trazas"),
        ("0", "🚪", "Salir del sistema", "Guarda estado y finaliza sesión")
    ]
    
    for clave, icono, titulo, descripcion in opciones:
        if Config.mostrar_colores:
            print(f"  {Colores.colorear(f'{clave}.', Colores.AMARILLO_B)} {icono} {Colores.colorear(titulo, Colores.BLANCO_B)}")
            print(f"     {Colores.gris(descripcion)}")
        else:
            print(f"  {clave}. {icono} {titulo}")
            print(f"     {descripcion}")
    
    print(Colores.gris("─" * 60))

def configurar_modo_ejecucion():
    print(f"\n{Colores.titulo('⚙️ CONFIGURACIÓN DEL MODO DE EJECUCIÓN')}")
    print(Colores.gris("─" * 50))
    
    modos_disponibles = [
        (ModoEjecucion.AUTO, "🚀 AUTO", "Ejecución rápida sin pausas. Ideal para pruebas masivas."),
        (ModoEjecucion.PASO_A_PASO, "👣 PASO", "Pausa tras cada operación principal. Aprendizaje guiado."),
        (ModoEjecucion.DETALLADO, "🔬 DETALLADO", "Pausa + información extendida de cada paso."),
        (ModoEjecucion.DEPURACION, "🐛 DEPURACIÓN", "Breakpoints, inspección de tokens y trazas completas.")
    ]
    
    print("\nSeleccione el modo deseado:")
    for i, (modo, etiqueta, descripcion) in enumerate(modos_disponibles, 1):
        actual = " ✓" if modo == Config.modo else ""
        print(f"  {Colores.colorear(f'[{i}]', Colores.AZUL_B)} {etiqueta}{actual}")
        print(f"      {Colores.gris(descripcion)}")
    
    print(f"\n  {Colores.gris('[V] Volver al menú principal')}")
    
    while True:
        opcion = input(f"\n  {Colores.info('Tu elección [1-4/V]')}: ").strip().lower()
        mapping = {"1": ModoEjecucion.AUTO, "2": ModoEjecucion.PASO_A_PASO,
                  "3": ModoEjecucion.DETALLADO, "4": ModoEjecucion.DEPURACION}
        if opcion in mapping:
            Config.modo = mapping[opcion]
            print(f"  {Colores.exito(f'✓ Modo {mapping[opcion].value.upper()} activado')}")
            break
        elif opcion in ["v", "volver", ""]:
            return
        else:
            print(f"  {Colores.error('❌ Opción no válida. Intenta nuevamente.')}")
    
    if Config.modo != ModoEjecucion.AUTO:
        print(f"\n{Colores.info('📋 Opciones de visualización:')}")
        opciones_vis = [
            ("tokens", "Mostrar detalles de tokens", Config.mostrar_tokens),
            ("semantica", "Mostrar operaciones semánticas", Config.mostrar_semantica),
            ("arbol", "Mostrar árbol sintáctico", Config.mostrar_arbol),
            ("colores", "Usar colores en terminal", Config.mostrar_colores)
        ]
        for clave, descripcion, actual in opciones_vis:
            estado = "✓" if actual else "✗"
            print(f"  [{estado}] {descripcion} ({clave})")
        print(f"\n  {Colores.gris('Escribe las opciones a activar, separadas por coma. Ej: tokens,semantica')}")
        activar = input(f"  Activar: ").strip().lower()
        if activar:
            activas = [x.strip() for x in activar.split(",")]
            for clave, _, _ in opciones_vis:
                if clave in activas:
                    setattr(Config, f"mostrar_{clave}", True)
                    print(f"  {Colores.exito(f'✓ {clave} activado')}")
    
    Config.pausar("Configuración aplicada", fuerza=True)

def visualizar_arbol_sintactico():
    print(f"\n{Colores.titulo('🌳 ÁRBOL SINTÁCTICO ACTUAL')}")
    print(Colores.gris("─" * 60))
    if not _registro_tokens:
        print(f"  {Colores.gris('(No hay tokens procesados aún)')}")
        Config.pausar()
        return
    raices = [t for t in _registro_tokens.values() if t.padre_id is None]
    if not raices:
        raices = [min(_registro_tokens.values(), key=lambda t: t.id_token)]
    print(f"\n{Colores.info(f'Raíz del análisis: {raices[0]}')}")
    print()
    def imprimir_nodo(token: Token, indent: int = 0, es_ultimo: bool = True):
        prefix = "  " * indent
        connector = "└─ " if es_ultimo else "├─ "
        colores_tipo = {"NP": Colores.VERDE, "VP": Colores.AZUL, "PP": Colores.MAGENTA, "Q-NP": Colores.AMARILLO}
        color = colores_tipo.get(token.tipo, Colores.BLANCO)
        linea = f"{prefix}{connector}{Colores.colorear(token.valor, color)}"
        linea += f" {Colores.gris(f'[{token.tipo}]')}"
        if "VOZ" in token.atributos:
            linea += f" {Colores.gris(f'(voz:{token.atributos["VOZ"]})')}"
        if "TRANS" in token.atributos:
            linea += f" {Colores.gris(f'({token.atributos["TRANS"]})')}"
        print(linea)
        hijos = [h for h in _registro_tokens.values() if h.padre_id == token.id_token]
        for i, hijo in enumerate(hijos):
            es_ultimo_hijo = (i == len(hijos) - 1)
            imprimir_nodo(hijo, indent + 1, es_ultimo_hijo)
    for i, raiz in enumerate(raices):
        if i > 0:
            print(f"\n{Colores.gris('─' * 40)}\n")
        imprimir_nodo(raiz)
    print(f"\n{Colores.gris(f'Total tokens en árbol: {len(_registro_tokens)}')}")
    Config.pausar("Árbol mostrado", fuerza=True)

def mostrar_estado_modelo():
    print(f"\n{Colores.titulo('📊 ESTADO DEL MODELO DE CONOCIMIENTO')}")
    print(Colores.gris("─" * 60))
    print(f"\n{Colores.info('📈 Estadísticas de sesión:')}")
    stats = [
        ("Tokens creados", Config.estadisticas.get("tokens_creados", 0)),
        ("Logs INFO", Config.estadisticas.get("log_info", 0)),
        ("Logs SEM", Config.estadisticas.get("log_sem", 0)),
        ("Análisis realizados", len([h for h in Config.historial if "oración" in h.get("mensaje", "").lower()]))
    ]
    for label, valor in stats:
        print(f"  • {label}: {Colores.colorear(str(valor), Colores.AZUL_B)}")
    print(f"\n{Colores.info('📦 Objetos registrados en el modelo:')}")
    if not _modelo_objetos:
        print(f"  {Colores.gris('  (El modelo está vacío)')}")
    else:
        por_clase = defaultdict(list)
        for id_obj, datos in _modelo_objetos.items():
            clase = datos.get("SFRAME", "UNKNOWN")
            por_clase[clase].append((id_obj, datos))
        for clase, objetos in por_clase.items():
            clase_enum = ClaseSemantica(clase) if clase in [c.value for c in ClaseSemantica] else ClaseSemantica.UNKNOWN
            print(f"\n  {clase_enum.emoji()} {clase_enum.descripcion()}:")
            for id_obj, datos in objetos:
                nombre = datos.get("NAME", "N/A")
                attrs = datos.get("atributos", {})
                print(f"    • {Colores.colorear(id_obj, Colores.VERDE_B)}: {nombre}")
                if attrs and Config.nivel_log.value >= NivelLog.DEBUG.value:
                    for k, v in list(attrs.items())[:2]:
                        print(f"      {Colores.gris(f'  {k}: {v}')}")
    print(f"\n{Colores.info('⚡ Estado temporal:')}")
    print(f"  • PPs en cache: {Colores.colorear(str(len(_pp_cache)), Colores.CYAN)}")
    print(f"  • Breakpoints activos: {len(Config.breakpoints)}")
    print(f"  • Modo actual: {Colores.colorear(Config.modo.value.upper(), Colores.AMARILLO_B)}")
    Config.pausar("Estado mostrado", fuerza=True)

def navegar_historial():
    print(f"\n{Colores.titulo('📜 NAVEGADOR DE HISTORIAL')}")
    print(Colores.gris("─" * 60))
    if not Config.historial:
        print(f"  {Colores.gris('(No hay registros en el historial)')}")
        Config.pausar()
        return
    print(f"\n{Colores.info('🔍 Opciones de filtrado:')}")
    print("  [1] Mostrar todos")
    print("  [2] Solo errores")
    print("  [3] Solo semántica")
    print("  [4] Buscar texto...")
    print("  [0] Volver")
    opcion = input(f"\n  Filtro: ").strip()
    registros = Config.historial
    if opcion == "2":
        registros = [r for r in registros if r["nivel"] == "ERROR"]
    elif opcion == "3":
        registros = [r for r in registros if r["nivel"] == "SEM"]
    elif opcion == "4":
        busqueda = input("  Texto a buscar: ").strip().lower()
        registros = [r for r in registros if busqueda in r["mensaje"].lower() or busqueda in r.get("funcion", "").lower()]
    print(f"\n{Colores.gris(f'Mostrando {len(registros)} registros (últimos 30):')}")
    for registro in registros[-30:]:
        timestamp = registro["timestamp"]
        nivel = registro["nivel"]
        mensaje = registro["mensaje"]
        funcion = registro.get("funcion", "")
        prefijos = {"ERROR": "❌", "WARN": "⚠", "SEM": "🔍", "SYN": "📝", "INFO": "ℹ", "DEBUG": "🐛"}
        icono = prefijos.get(nivel, "•")
        linea = f"[{timestamp}] {icono} {mensaje}"
        if funcion and Config.nivel_log.value >= NivelLog.DEBUG.value:
            linea += f" [{funcion}]"
        print(f"  {Colores.gris(linea)}")
    print(f"\n{Colores.gris('Presiona ENTER para continuar...')}")
    input()

def mostrar_ayuda_contextual():
    print(f"\n{Colores.titulo('❓ AYUDA Y REFERENCIA RÁPIDA')}")
    print(Colores.gris("─" * 60))
    secciones = [
        ("📝 Oraciones de ejemplo", [
            "• 'The block exerts a force on the pole'",
            "• 'A 10 ft pole rests against a wall'", 
            "• 'Its end is at point B'",
            "• 'What force is the block exerting?'",
            "• 'Calculate the tension in the rope'"
        ]),
        ("🔤 Vocabulario reconocido", [
            "• Sustantivos: block, pole, rope, force, mass, point, end, center",
            "• Verbos: exert, apply, push, pull, lift, move, rest, attach",
            "• Preposiciones: on, at, from, to, with, by, of, against",
            "• Mediciones: números + unidades (ft, m, N, kg, s)"
        ]),
        ("⌨️ Comandos interactivos", [
            "• En modo PASO/DETALLADO: ENTER para continuar",
            "• En menú principal: números 0-8 para navegar",
            "• En configuración: escribe opciones separadas por coma",
            "• En cualquier momento: Ctrl+C para salir"
        ]),
        ("🔧 Tips de depuración", [
            "• Usa modo DEPURACIÓN para breakpoints",
            "• Activa nivel_log=DEBUG para trazas completas",
            "• Usa token.inspeccionar() para ver detalles internos",
            "• Exporta resultados con opción 6 para análisis posterior"
        ])
    ]
    for titulo, items in secciones:
        print(f"\n{Colores.info(titulo)}:")
        for item in items:
            print(f"  {Colores.gris(item)}")
    print(f"\n{Colores.gris('💡 Consejo: Usa modo DETALLADO para aprender el flujo paso a paso')}")
    Config.pausar("Ayuda mostrada", fuerza=True)

def configurar_depuracion():
    print(f"\n{Colores.titulo('🐛 CONFIGURACIÓN DE DEPURACIÓN')}")
    print(Colores.gris("─" * 60))
    print(f"\n{Colores.info('Breakpoints disponibles:')}")
    funciones_debug = [
        "analizar_clausula", "dispatch_frase_nominal", "analizar_grupo_verbal",
        "identificar_referente", "ejecutar_semantica_vp", "analizar_frase_preposicional"
    ]
    for func in funciones_debug:
        activo = "✓" if func in Config.breakpoints else " "
        print(f"  [{activo}] {func}")
    print(f"\n{Colores.gris('Escribe nombres de función para agregar breakpoints, separados por coma.')}")
    print(f"{Colores.gris('Ejemplo: analizar_clausula,identificar_referente')}")
    entrada = input(f"\n  Breakpoints: ").strip()
    if entrada:
        nuevas = [f.strip() for f in entrada.split(",")]
        for func in nuevas:
            if func in funciones_debug:
                Config.registrar_breakpoint(func)
                print(f"  {Colores.exito(f'✓ {func} agregado')}")
            else:
                print(f"  {Colores.advertencia(f'⚠ {func} no es una función válida')}")
    print(f"\n{Colores.info('Nivel de log recomendado para depuración: DEBUG')}")
    if Config.nivel_log != NivelLog.DEBUG:
        cambiar = input("  ¿Cambiar a DEBUG? [s/N]: ").strip().lower()
        if cambiar in ["s", "si", "y", "yes"]:
            Config.nivel_log = NivelLog.DEBUG
            print(f"  {Colores.exito('✓ Nivel de log actualizado')}")
    Config.pausar("Configuración de depuración aplicada", fuerza=True)

# ============================================================
#  ALGORITMO PRINCIPAL (estructura original preservada)
# ============================================================

def isaac_principal():
    Config.reset()
    _registro_tokens.clear()
    _modelo_objetos.clear()
    _pp_cache.clear()
    Config.log("Sistema ISAAC iniciado", "INFO", "isaac_principal", fuerza=True)
    mostrar_banner()
    while True:
        try:
            mostrar_menu_principal()
            opcion = input(f"\n  {Colores.info('Selecciona una opción [0-8]')}: ").strip()
            if opcion == "1":
                analizar_oracion_interactiva()
            elif opcion == "2":
                configurar_modo_ejecucion()
            elif opcion == "3":
                visualizar_arbol_sintactico()
            elif opcion == "4":
                mostrar_estado_modelo()
            elif opcion == "5":
                navegar_historial()
            elif opcion == "6":
                formato = input("  Formato de exportación [json]: ").strip().lower() or "json"
                archivo = Config.exportar_estado(formato)
                if archivo:
                    print(f"  {Colores.exito(f'✓ Exportado a: {archivo}')}")
            elif opcion == "7":
                mostrar_ayuda_contextual()
            elif opcion == "8":
                configurar_depuracion()
            elif opcion == "0":
                if Config.exportar_automatico and Config.historial:
                    Config.exportar_estado()
                print(f"\n  {Colores.titulo('👋 ¡Gracias por usar ISAAC!')}")
                Config.log("Sistema ISAAC finalizado por usuario", "INFO", fuerza=True)
                break
            else:
                print(f"\n  {Colores.error('❌ Opción no válida. Por favor selecciona 0-8.')}")
                time.sleep(1.5)
        except KeyboardInterrupt:
            print(f"\n\n  {Colores.advertencia('⚠️ Ejecución interrumpida por usuario (Ctrl+C)')}")
            confirmar = input("  ¿Salir definitivamente? [s/N]: ").strip().lower()
            if confirmar in ["s", "si", "y", "yes"]:
                print(f"  {Colores.info('👋 ¡Hasta luego!')}")
                break
            else:
                print(f"  {Colores.info('↩️ Continuando...')}")
                continue
        except Exception as e:
            print(f"\n  {Colores.error(f'❌ Error inesperado: {type(e).__name__}: {e}')}")
            if Config.nivel_log.value >= NivelLog.DEBUG.value:
                import traceback
                print(f"  {Colores.gris(traceback.format_exc())}")
            if Config.modo != ModoEjecucion.AUTO:
                input(f"  {Colores.gris('[ENTER] para continuar...')}")

def analizar_oracion_interactiva():
    print(f"\n{Colores.titulo('🔍 ANÁLISIS DE ORACIÓN')}")
    print(Colores.gris("─" * 60))
    while True:
        oracion = input(f"  {Colores.info('Ingresa la oración a analizar')}: ").strip()
        if not oracion:
            print(f"  {Colores.error('❌ La oración no puede estar vacía.')}")
            continue
        if len(oracion) < 3:
            print(f"  {Colores.advertencia('⚠ Oración muy corta. ¿Es correcta?')}")
            confirmar = input("  ¿Continuar de todos modos? [s/N]: ").strip().lower()
            if confirmar not in ["s", "si", "y", "yes"]:
                continue
        break
    Config.analisis_actual = {
        "oracion": oracion,
        "inicio": datetime.now().strftime("%H:%M:%S"),
        "pasos": [],
        "tokens_generados": []
    }
    Config.log(f"Oración recibida: '{oracion}'", "INFO", "analizar_oracion_interactiva", fuerza=True)
    if Config.modo != ModoEjecucion.AUTO:
        print(f"\n  {Animaciones.spinner('Preprocesando oración...', 0)}", end="\r")
        time.sleep(0.3)
        print(f"  {Animaciones.spinner('Preprocesando oración...', 1)}", end="\r")
        time.sleep(0.3)
        print(f"  {Animaciones.spinner('Preprocesando oración...', 2)}", end="\r")
        time.sleep(0.3)
        print("  " + " " * 40 + "\r", end="")
    Config.pausar("Preprocesamiento completado")
    print(f"\n{Colores.info('📋 Paso 1: Determinando tipo de cláusula...')}")
    tipo_clausa = determinar_tipo_clausa(oracion)
    if Config.mostrar_estado:
        emoji = tipo_clausa.emoji() if hasattr(tipo_clausa, 'emoji') else "❓"
        print(f"  {emoji} Tipo detectado: {Colores.colorear(tipo_clausa.value.upper(), Colores.AZUL_B)}")
    Config.analisis_actual["pasos"].append({"paso": 1, "accion": "determinar_tipo_clausula", "resultado": tipo_clausa.value})
    Config.pausar()
    print(f"\n{Colores.info(f'📋 Paso 2: Analizando cláusula {tipo_clausa.value}...')}")
    if Config.modo != ModoEjecucion.AUTO:
        for i in range(0, 101, 20):
            print(f"\r  {Animaciones.barra_progreso(i)}", end="")
            time.sleep(0.1)
        print()
    match tipo_clausa:
        case TipoClausa.DECLARATIVA | TipoClausa.IMPERATIVA:
            token_raiz = analizar_clausula(oracion)
        case TipoClausa.INTERROGATIVA:
            token_raiz = analizar_clausula_interrogativa(oracion)
        case TipoClausa.EXCLAMATIVA:
            Config.log("Cláusula exclamativa no implementada completamente", "WARN")
            token_raiz = analizar_clausula(oracion)
        case _:
            Config.log(f"Tipo de cláusula no reconocido: {tipo_clausa.value}", "ERROR")
            print(f"  {Colores.error('❌ Tipo de cláusula no soportado')}")
            token_raiz = None
    Config.analisis_actual["pasos"].append({"paso": 2, "accion": "analizar_clausula", "exitoso": token_raiz is not None})
    Config.pausar()
    if token_raiz is None:
        print(f"\n  {Colores.error('❌ [ERROR] La oración no pudo ser analizada sintácticamente.')}")
        Config.log("Análisis sintáctico FALLIDO", "ERROR", fuerza=True)
        Config.analisis_actual["error"] = "fallo_sintactico"
    else:
        print(f"\n  {Colores.exito(f'✅ [OK] Token raíz generado: {token_raiz}')}")
        Config.log(f"Análisis sintáctico EXITOSO: {token_raiz}", "INFO", fuerza=True)
        _registro_tokens[token_raiz.id_token] = token_raiz
        Config.analisis_actual["tokens_generados"].append(token_raiz.to_dict())
        if Config.mostrar_arbol and Config.modo != ModoEjecucion.AUTO:
            print(f"\n{Colores.info('🌳 Vista rápida del árbol:')}")
            print(f"  {token_raiz.to_tree_node()}")
            if token_raiz.hijos_ids:
                print(f"  {Colores.gris(f'  └─ ... y {len(token_raiz.hijos_ids)} hijo(s) más')}")
        print(f"\n  {Colores.info('¿Ejecutar procesamiento semántico?')}")
        print(f"  {Colores.gris('[ENTER]=Sí  [N]=No  [I]=Inspeccionar token')}")
        resp_sem = input("  Respuesta: ").strip().lower()
        if resp_sem in ["", "s", "si", "y", "yes"]:
            print(f"\n{Colores.info('🔍 Paso 4: Ejecutando driver semántico...')}")
            ejecutar_semantica_vp(token_raiz)
            print(f"\n  {Colores.exito('✨ Procesamiento semántico completado.')}")
            Config.analisis_actual["pasos"].append({"paso": 4, "accion": "ejecutar_semantica", "exitoso": True})
        elif resp_sem == "i":
            print(token_raiz.inspeccionar())
            input(f"\n  {Colores.gris('[ENTER] para continuar...')}")
        else:
            Config.log("Procesamiento semántico omitido por usuario", "INFO")
            Config.analisis_actual["semantica_omitida"] = True
    Config.analisis_actual["fin"] = datetime.now().strftime("%H:%M:%S")
    print(f"\n{Colores.titulo('📊 RESUMEN DEL ANÁLISIS')}")
    print(Colores.gris("─" * 40))
    print(f"  Oración: {oracion[:50]}{'...' if len(oracion) > 50 else ''}")
    print(f"  Tipo: {tipo_clausa.emoji() if hasattr(tipo_clausa, 'emoji') else ''} {tipo_clausa.value}")
    print(f"  Resultado: {'✅ Éxito' if token_raiz else '❌ Fallo'}")
    print(f"  Tokens creados: {Config.estadisticas.get('tokens_creados', 0)}")
    print(f"  Duración: {Config.analisis_actual['inicio']} → {Config.analisis_actual['fin']}")
    if Config.exportar_automatico or input(f"\n  {Colores.gris('¿Exportar este análisis? [N/s]')}: ").strip().lower() == "s":
        Config.exportar_estado()
    Config.pausar("Análisis de oración finalizado", fuerza=True)

# ============================================================
#  MÓDULOS DE ANÁLISIS (estructura original, correcciones mínimas)
# ============================================================

def determinar_tipo_clausa(oracion: str) -> TipoClausa:
    Config.log("Entrando a determinar_tipo_clausa", "SYN", "determinar_tipo_clausula", 
              extra={"oracion_preview": oracion[:30]}, 
              fuerza=Config.verificar_breakpoint("determinar_tipo_clausula"))
    palabras = oracion.strip().lower().split()
    if not palabras:
        Config.log("Oración vacía → declarativa por defecto", "WARN")
        return TipoClausa.DECLARATIVA
    primera_p = palabras[0]
    Config.log(f"Primera palabra: '{primera_p}'", "SYN", "determinar_tipo_clausula")
    interrogativas = {"what", "which", "how", "where", "when", "who", "whom", "whose"}
    if primera_p in interrogativas:
        Config.log(f"→ Palabra interrogativa '{primera_p}' detectada", "SYN")
        return TipoClausa.INTERROGATIVA
    imperativas = {"find", "calculate", "determine", "compute", "solve", "show"}
    if primera_p in imperativas:
        Config.log(f"→ Verbo imperativo '{primera_p}' detectado", "SYN")
        return TipoClausa.IMPERATIVA
    if oracion.strip().endswith("!") or primera_p in {"wow", "oh", "ah"}:
        Config.log(f"→ Indicador de exclamación detectado", "SYN")
        return TipoClausa.EXCLAMATIVA
    Config.log(f"→ Cláusula declarativa por defecto", "SYN")
    return TipoClausa.DECLARATIVA

def analizar_clausula(oracion: str) -> Optional[Token]:
    nombre_func = "analizar_clausula"
    Config.log(f"Entrando a {nombre_func}", "SYN", nombre_func, 
              fuerza=Config.verificar_breakpoint(nombre_func))
    Config.pausar(f"Debug: {nombre_func}") if Config.verificar_breakpoint(nombre_func) else None
    pp_hold: Optional[str] = None
    if comienza_con_preposicion(oracion):
        Config.log("Detectada preposición inicial → analizando PP en HOLD", "SYN", nombre_func)
        pp_hold = analizar_frase_preposicional(None, oracion)
        if pp_hold:
            Config.log(f"PP en HOLD: {pp_hold}", "INFO", nombre_func)
        Config.pausar() if Config.modo != ModoEjecucion.AUTO else None
    Config.log("Analizando frase nominal sujeto (NP)...", "SYN", nombre_func)
    token_np = dispatch_frase_nominal(oracion)
    if token_np is None:
        Config.log("❌ Fallo al analizar NP sujeto", "ERROR", nombre_func)
        return None
    Config.log(f"✓ NP sujeto: {token_np}", "INFO", nombre_func)
    _registro_tokens[token_np.id_token] = token_np
    Config.pausar()
    Config.log("Analizando frase verbal (VP) con sujeto...", "SYN", nombre_func)
    token_vp = analizar_frase_verbal(token_np)
    if token_vp is None:
        Config.log("❌ Fallo al analizar VP", "ERROR", nombre_func)
        return None
    Config.log(f"✓ VP generado: {token_vp}", "INFO", nombre_func)
    _registro_tokens[token_vp.id_token] = token_vp
    token_vp.agregar_hijo(token_np)
    if pp_hold and puede_adjuntarse_pp(pp_hold, token_vp):
        Config.log(f"Adjuntando PP de HOLD al VP...", "SYN", nombre_func)
        adjuntar_pp(token_vp, pp_hold)
        Config.log(f"✓ PP adjuntada: {pp_hold}", "INFO", nombre_func)
    Config.log(f"Saliendo de {nombre_func}", "SYN", nombre_func)
    return token_vp

def analizar_clausula_interrogativa(oracion: str) -> Optional[Token]:
    nombre_func = "analizar_clausula_interrogativa"
    Config.log(f"Entrando a {nombre_func}", "SYN", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    palabras = oracion.strip().split()
    if not palabras:
        return None
    palabra_q = palabras[0]
    Config.log(f"Palabra interrogativa: '{palabra_q}'", "INFO", nombre_func)
    Config.log("Creando token de pregunta...", "SYN", nombre_func)
    token_npq = crear_token_pregunta(palabra_q)
    Config.log(f"Token-Q creado: {token_npq}", "INFO", nombre_func)
    _registro_tokens[token_npq.id_token] = token_npq
    Config.pausar()
    Config.log("Analizando grupo verbal con sujeto-Q...", "SYN", nombre_func)
    token_vpr = analizar_grupo_verbal(token_npq, es_preg=True)
    if token_vpr:
        _registro_tokens[token_vpr.id_token] = token_vpr
        token_vpr.agregar_hijo(token_npq)
    Config.log(f"Saliendo de {nombre_func}", "SYN", nombre_func)
    return token_vpr if token_vpr else None

def dispatch_frase_nominal(entrada: str) -> Optional[Token]:
    nombre_func = "dispatch_frase_nominal"
    Config.log(f"Entrando a {nombre_func}", "SYN", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    palabras = entrada.strip().split()
    if not palabras:
        return None
    primera_p = palabras[0].lower()
    Config.log(f"Evaluando primera palabra: '{primera_p}'", "SYN", nombre_func)
    if es_pronombre(primera_p):
        Config.log("→ Tipo: PRONOMBRE", "SYN", nombre_func)
        return analizar_pronombre(primera_p)
    elif es_nombre_propio(primera_p) or es_geoname(primera_p):
        Config.log("→ Tipo: NOMBRE_PROPIO/GEONAME", "SYN", nombre_func)
        return analizar_frase_nominal_nombre_propio(primera_p)
    elif es_medicion(primera_p):
        Config.log("→ Tipo: MEDICIÓN", "SYN", nombre_func)
        return analizar_frase_nominal_medicion(primera_p)
    else:
        Config.log("→ Tipo: SUSTANTIVO_COMÚN", "SYN", nombre_func)
        return analizar_frase_nominal(primera_p)

def analizar_frase_nominal(palabra: str) -> Optional[Token]:
    nombre_func = "analizar_frase_nominal"
    Config.log(f"Analizando FN común: '{palabra}'", "SYN", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    Config.pausar() if Config.verificar_breakpoint(nombre_func) else None
    nbr = obtener_atributo_global("NBR", "singular")
    wd = obtener_atributo_global("NSFORM", palabra)
    det = obtener_determinante()
    qty = obtener_cantidad()
    Config.log(f"Atributos base: NBR={nbr}, DET={det}, QTY={qty}", "SYN", nombre_func)
    tok = Token(valor=wd, tipo="NP", funcion_origen=nombre_func, posicion_entrada=0)
    tok.asignar_atributo("DET", det, nombre_func)
    tok.asignar_atributo("QTY", qty, nombre_func)
    tok.asignar_atributo("NBR", nbr, nombre_func)
    tok.asignar_atributo("LFRAME", "NP", nombre_func)
    Config.pausar("Token base creado")
    if es_pron_posesivo(palabra):
        Config.log("Detectado pronombre posesivo → resolviendo referente...", "SEM", nombre_func)
        ref_pron = identificar_referente_pron(palabra)
        tok.agregar_modificador("POSSBY", ref_pron, nombre_func)
        Config.log(f"✓ POSSBY({ref_pron}) agregado", "INFO", nombre_func)
        Config.pausar()
    Config.log("Recolectando modificadores previos...", "SYN", nombre_func)
    mods = recolectar_modificadores_previos()
    mods = eliminar_nulladj(mods)
    expansion = expandir_definicion(wd)
    if expansion:
        Config.log(f"Expansión léxica: {expansion}", "SEM", nombre_func)
        tok.asignar_atributo("SFRAME", obtener_sframe_expansion(expansion), nombre_func)
        mods_extra = obtener_mods_expansion(expansion)
        for mod in mods_extra:
            tok.agregar_modificador(mod["tipo"], mod["valor"], nombre_func)
        Config.pausar()
    for mod in mods:
        try:
            if rutina_semantica_disponible(mod):
                ejecutar_semantica_mod(mod, tok)
            else:
                tok.agregar_modificador(mod["tipo"], mod["valor"], nombre_func)
        except Exception as e:
            tok.errores.append(f"Error en mod {mod}: {e}")
            Config.log(f"Error aplicando mod {mod}: {e}", "ERROR", nombre_func)
    if hay_conjuncion():
        Config.log("Detectada conjunción → analizando FN compuesta...", "SYN", nombre_func)
        analizar_frase_nominal_conjoined(tok, mods)
    tok.procesado = True
    _registro_tokens[tok.id_token] = tok
    Config.log(f"✓ FN analizada: {tok}", "INFO", nombre_func)
    return tok

def analizar_frase_nominal_nombre_propio(nombre: str) -> Optional[Token]:
    nombre_func = "analizar_frase_nominal_nombre_propio"
    Config.log(f"Analizando FN nombre propio: '{nombre}'", "SYN", nombre_func)
    hay_aposicion = hay_fn_en_aposicion()
    if hay_aposicion:
        Config.log("Detectada aposición → creando token unificado...", "SYN", nombre_func)
        tok = unir_con_aposicion(nombre)
        tok.asignar_atributo("NAME", nombre, nombre_func)
        Config.log(f"✓ Token unificado: {tok}", "INFO", nombre_func)
        return tok
    else:
        Config.log("Sin aposición → flujo estándar...", "SYN", nombre_func)
        return analizar_frase_nominal_desde_c(nombre, [])

def analizar_frase_nominal_desde_c(nombre: str, mods: List[Dict]) -> Optional[Token]:
    nombre_func = "analizar_frase_nominal_desde_c"
    Config.log("Analizando FN desde punto C...", "SYN", nombre_func)
    nbr = obtener_atributo_global("NBR", "singular")
    det = obtener_determinante()
    qty = obtener_cantidad()
    tok = Token(valor=nombre, tipo="NP", funcion_origen=nombre_func)
    tok.asignar_atributo("DET", det, nombre_func)
    tok.asignar_atributo("QTY", qty, nombre_func)
    tok.asignar_atributo("NBR", nbr, nombre_func)
    ejecutar_semantica_geoname(tok, mods)
    tok.procesado = True
    _registro_tokens[tok.id_token] = tok
    Config.log(f"✓ FN nombre propio: {tok}", "INFO", nombre_func)
    return tok

def analizar_frase_nominal_medicion(valor: str) -> Optional[Token]:
    nombre_func = "analizar_frase_nominal_medicion"
    Config.log(f"Analizando FN medición: '{valor}'", "SYN", nombre_func)
    unidad = obtener_unidad_medicion()
    if precede_preposicion_relativa():
        Config.log(f"Medición '{valor} {unidad}' → parte de PP", "INFO", nombre_func)
        return None
    if es_modificador_de_sustantivo():
        Config.log(f"Medición como modificador de sustantivo", "SYN", nombre_func)
        mod_med = {"tipo": "LENGTH", "valor": f"{valor} {unidad}"}
        agregar_modificador_contexto(mod_med)
        return Token(valor=unidad, tipo="MOD", atributos={"QTY": valor})
    else:
        Config.log(f"Medición como FN autónoma", "SYN", nombre_func)
        tok = Token(valor=unidad, tipo="NP", funcion_origen=nombre_func)
        tok.asignar_atributo("QTY", valor, nombre_func)
        tok.asignar_atributo("SFRAME", "MEASU", nombre_func)
        tok.procesado = True
        _registro_tokens[tok.id_token] = tok
        Config.log(f"✓ FN medición: {tok}", "INFO", nombre_func)
        return tok

def analizar_frase_nominal_conjoined(token_base: Token, mods: List[Dict]) -> None:
    nombre_func = "analizar_frase_nominal_conjoined"
    Config.log("Analizando FN conjuntada...", "SYN", nombre_func)
    token_b = dispatch_frase_nominal(obtener_siguiente_entrada())
    if token_b is None:
        return
    if es_pronombre_token(token_base) or es_pronombre_token(token_b):
        Config.log("❌ Pronombres prohibidos en FN compuestas", "ERROR", nombre_func)
        return
    clase_a = obtener_clase_semantica(token_base)
    clase_b = obtener_clase_semantica(token_b)
    if clase_a != clase_b:
        Config.log(f"❌ Clases incompatibles: {clase_a.value} vs {clase_b.value}", "ERROR", nombre_func)
        if modificador_es_of(mods):
            Config.log("Test OF: objeto compuesto rechazado", "SEM", nombre_func)
    else:
        Config.log(f"✓ FN conjuntada válida: {token_base} + {token_b}", "INFO", nombre_func)
        if contiene_ambos(mods):
            token_base.agregar_modificador("QNTFR", "EACH", nombre_func)
            token_base.agregar_modificador("QTY", "2", nombre_func)

def analizar_pronombre(palabra: str) -> Optional[Token]:
    nombre_func = "analizar_pronombre"
    Config.log(f"Analizando pronombre: '{palabra}'", "SYN", nombre_func)
    referente = emparejar_pronombre(palabra)
    if not referente:
        Config.log(f"❌ No se encontró referente para '{palabra}'", "WARN", nombre_func)
        return None
    Config.log(f"Referente encontrado: {referente}", "INFO", nombre_func)
    tok = Token(valor=referente, tipo="NP", funcion_origen=nombre_func)
    if es_plural(referente):
        tok.agregar_modificador("QNTFR", "EACH", nombre_func)
        Config.log("Agregado QNTFR EACH por plural", "SYN", nombre_func)
    identificar_referente(tok)
    tok.procesado = True
    _registro_tokens[tok.id_token] = tok
    Config.log(f"✓ Pronombre resuelto: {tok}", "INFO", nombre_func)
    return tok

def identificar_referente(tok: Token) -> None:
    nombre_func = "identificar_referente"
    Config.log(f"IDRFNT: Buscando referente para {tok}", "SEM", nombre_func)
    sframe = tok.obtener_atributo("SFRAME", "PHYSOB")
    candidatos = obtener_candidatos_modelo(sframe)
    for candidato in candidatos:
        if coincide_referente(tok, candidato):
            tok.asignar_atributo("RFNT", candidato, nombre_func)
            Config.log(f"✓ Referente encontrado: {candidato}", "SEM", nombre_func)
            return
    rfnt = crear_obj_modelo(tok)
    tok.asignar_atributo("RFNT", rfnt, nombre_func)
    Config.log(f"✓ Nuevo objeto creado: {rfnt}", "INFO", nombre_func)

# ✅ CORRECCIÓN CRÍTICA: hay_verbo con estado para evitar bucle infinito
_verbo_llamado = False

def analizar_grupo_verbal(np_hd: Token, es_preg: bool = False) -> Optional[Token]:
    global _verbo_llamado  # ✅ Estado para evitar bucle
    nombre_func = "analizar_grupo_verbal"
    Config.log(f"Entrando a {nombre_func}", "SYN", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    Config.pausar(f"Debug: {nombre_func}") if Config.verificar_breakpoint(nombre_func) else None
    
    # ✅ CORRECCIÓN: hay_verbo ahora devuelve False después de la primera llamada
    if not hay_verbo():
        Config.log("❌ No hay verbo en posición esperada", "ERROR", nombre_func)
        return None
    
    vb: Optional[str] = None
    auxiliares: List[str] = []
    
    if es_preg and hay_verbo_previo_separado():
        vb = obtener_verbo_previo()
        Config.log(f"Verbo previo recuperado: {vb}", "INFO", nombre_func)
    
    Config.log("Buscando verbo raíz y auxiliares...", "SYN", nombre_func)
    iteracion = 0
    while True:
        iteracion += 1
        token_actual = obtener_token_actual()
        # ✅ CORRECCIÓN: hay_verbo() ahora tiene estado interno
        if hay_verbo():
            if vb is None:
                vb = token_actual
                Config.log(f"✓ Verbo raíz encontrado (iter {iteracion}): {vb}", "INFO", nombre_func)
            else:
                auxiliares.append(vb)
                Config.log(f"+ Auxiliar agregado: {vb}", "SYN", nombre_func)
                vb = token_actual
            avanzar_token()
        elif hay_adverbio():
            Config.log(f"+ Adverbio recolectado: {token_actual}", "SYN", nombre_func)
            avanzar_token()
        else:
            Config.log(f"Fin de búsqueda de verbos (iter {iteracion})", "SYN", nombre_func)
            break
    
    if not vb:
        Config.log("❌ No se encontró verbo raíz", "ERROR", nombre_func)
        return None
    
    tok_vp = Token(valor=vb, tipo="VP", funcion_origen=nombre_func)
    Config.log(f"Token VP creado: {tok_vp}", "INFO", nombre_func)
    Config.pausar()
    
    es_pasiva = determinar_voz_pasiva(auxiliares)
    tok_vp.asignar_atributo("VOZ", "PASV" if es_pasiva else "ACT", nombre_func)
    Config.log(f"Voz: {'PASIVA' if es_pasiva else 'ACTIVA'}", "SEM", nombre_func)
    
    asignar_transitividad(tok_vp, vb)
    if es_imperativo(np_hd, es_preg):
        tok_vp.asignar_atributo("MODO", "IMPERATIVO", nombre_func)
    
    if es_pasiva:
        tok_vp.asignar_atributo("OBJ", np_hd, nombre_func)
        Config.log(f"OBJ ← {np_hd} (voz pasiva)", "SEM", nombre_func)
    else:
        tok_vp.asignar_atributo("SUBJ", np_hd, nombre_func)
        Config.log(f"SUBJ ← {np_hd} (voz activa)", "SEM", nombre_func)
    
    Config.log(f"Saliendo de {nombre_func}", "SYN", nombre_func)
    return tok_vp

def analizar_frase_verbal(np_hd: Token) -> Optional[Token]:
    nombre_func = "analizar_frase_verbal"
    Config.log(f"Entrando a {nombre_func}", "SYN", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    Config.pausar(f"Debug: {nombre_func}") if Config.verificar_breakpoint(nombre_func) else None
    
    Config.log("Llamando a grupo verbal (VG)...", "SYN", nombre_func)
    token_gv = analizar_grupo_verbal(np_hd, es_preg=False)
    if token_gv is None:
        return None
    Config.pausar("VG completado")
    
    Config.log("Recolectando modificadores del VP...", "SYN", nombre_func)
    recolectar_modificadores_vp(token_gv)
    
    if hay_infinitivo_objeto():
        Config.log("Detectado infinitivo objeto...", "SYN", nombre_func)
        token_inf = analizar_frase_verbal_infinitiva()
        if token_inf:
            token_gv.asignar_atributo("INFOBJ", token_inf, nombre_func)
    
    if es_pregunta():
        recolectar_resto_grupo_pregunta(token_gv)
    
    pp_hold = obtener_pp_en_hold()
    if pp_hold and puede_adjuntarse_pp(pp_hold, token_gv):
        Config.log(f"Adjuntando PP de HOLD: {pp_hold}", "SYN", nombre_func)
        adjuntar_pp(token_gv, pp_hold)
        limpiar_hold()
    
    if hay_predicado_nominal():
        Config.log("Detectado predicado nominal...", "SYN", nombre_func)
        token_obj = dispatch_frase_nominal(obtener_siguiente_entrada())
        if token_obj:
            token_gv.asignar_atributo("PREDNOM", token_obj, nombre_func)
    elif hay_predicado_adjetival():
        adj_pred = obtener_adjetivo_pred()
        token_gv.asignar_atributo("PREDADJ", adj_pred, nombre_func)
        Config.log(f"Predicado adjetival: {adj_pred}", "INFO", nombre_func)
    
    if es_clause_dependiente(token_gv) and solo_contiene_verbo(token_gv):
        Config.log("❌ Cláusula dependiente inválida (solo verbo)", "ERROR", nombre_func)
        return None
    
    if es_frase_verbal_compuesta():
        Config.log("Detectada FV compuesta...", "SYN", nombre_func)
        sustituir_suj_obj_desde_fv_previo(token_gv)
    
    Config.log(f"✓ VP completado: {token_gv}", "INFO", nombre_func)
    Config.log(f"Saliendo de {nombre_func}", "SYN", nombre_func)
    return token_gv

def analizar_frase_preposicional(token_cabeza: Optional[Token], entrada: str) -> Optional[str]:
    nombre_func = "analizar_frase_preposicional"
    Config.log(f"Analizando PP para: '{entrada[:30]}...'", "SYN", nombre_func)
    pp_guardada = obtener_pp_cache(entrada)
    if pp_guardada:
        Config.log(f"Usando PP cacheada: {pp_guardada}", "INFO", nombre_func)
        if aplicar_test_semantico_pp(pp_guardada, token_cabeza):
            return pp_guardada
        return None
    prep = obtener_preposicion()
    token_np = dispatch_frase_nominal(obtener_siguiente_entrada())
    if token_np is None:
        return None
    if hay_medicion_previa_en_contexto():
        medicion = obtener_medicion_contexto()
        token_np = combinar_medicion_con_pp(medicion, prep, token_np)
    if es_pp_interrogativa(prep):
        token_np = crear_token_pregunta_pp(prep)
    if token_cabeza:
        exito = ejecutar_semantica_prep(prep, token_np, token_cabeza)
        if not exito:
            Config.log("Semántica diferida → guardando en PPS", "SEM", nombre_func)
            guardar_pp_diferida(token_cabeza, prep, token_np)
    guardar_pp_cache(entrada, f"{prep}:{token_np.valor}")
    resultado = f"{prep}:{token_np.valor}"
    Config.log(f"✓ PP analizada: {resultado}", "INFO", nombre_func)
    return resultado

def ejecutar_semantica_vp(token_raiz: Token) -> None:
    nombre_func = "ejecutar_semantica_vp"
    Config.log(f"EXVBSEM: Procesando {token_raiz}", "SEM", nombre_func,
              fuerza=Config.verificar_breakpoint(nombre_func))
    Config.pausar(f"Debug: {nombre_func}") if Config.verificar_breakpoint(nombre_func) else None
    
    verbo = token_raiz.obtener_atributo("VB", token_raiz.valor)
    Config.log(f"Verbo principal: '{verbo}'", "SEM", nombre_func)
    
    for attr in ["SUBJ", "OBJ"]:
        ref = token_raiz.obtener_atributo(attr)
        if ref and isinstance(ref, Token):
            Config.log(f"Resolviendo referente de {attr}...", "SEM", nombre_func)
            identificar_referente(ref)
    
    Config.log(f"Ejecutando rutina semántica de '{verbo}'...", "SEM", nombre_func)
    ejecutar_rutina_verbo(verbo, token_raiz)
    Config.pausar()
    
    pp_diferidas = obtener_pps_diferidas(token_raiz)
    for pp_actual in pp_diferidas:
        Config.log(f"Procesando PP diferida: {pp_actual}", "SEM", nombre_func)
        ejecutar_semantica_prep(
            obtener_prep(pp_actual),
            obtener_np_de_pp(pp_actual),
            token_raiz
        )
    
    if tiene_dclause(token_raiz):
        token_dcl = token_raiz.obtener_atributo("DCLAUSE")
        if token_dcl and isinstance(token_dcl, Token):
            Config.log("→ Procesando cláusula dependiente (recursivo)...", "SEM", nombre_func)
            ejecutar_semantica_vp(token_dcl)
    
    sframe = determinar_sframe_verbo(verbo, token_raiz)
    token_raiz.asignar_atributo("SFRAME", sframe, nombre_func)
    Config.log(f"✓ SFRAME del VP: {sframe}", "SEM", nombre_func)
    Config.log(f"✨ Procesamiento semántico COMPLETADO para {token_raiz}", "INFO", nombre_func)

# ============================================================
#  FUNCIONES AUXILIARES (stubs - estructura original preservada)
# ============================================================

_modelo_objetos: Dict[str, Dict] = {}
_pp_cache: Dict[str, str] = {}
_atributos_globales: Dict[str, Any] = {"NBR": "singular", "NSFORM": None}

def obtener_atributo_global(attr: str, default: Any = None) -> Any:
    return _atributos_globales.get(attr, default)
def obtener_determinante() -> str: return "the"
def obtener_cantidad() -> str: return ""
def es_pronombre(pal: str) -> bool:
    return pal.lower() in {"it","they","he","she","its","their","him","her","them","i","you","we","me","us"}
def es_pronombre_token(tok: Token) -> bool:
    return tok.obtener_atributo("ES_PRONOMBRE", False)
def es_nombre_propio(pal: str) -> bool:
    return pal and pal[0].isupper() and pal.isalpha()
def es_geoname(pal: str) -> bool:
    return pal.lower() in {"end","center","edge","top","bottom","side","point","position","middle"}
def es_medicion(pal: str) -> bool:
    try: float(pal); return True
    except ValueError: return False
def es_pron_posesivo(pal: str) -> bool:
    return pal.lower() in {"its","his","her","their","my","your","our"}
def crear_token_fn(wd: str) -> Token: return Token(valor=wd, tipo="NP")
def crear_token_vp(vb: str) -> Token: return Token(valor=vb, tipo="VP")
def crear_token_pregunta(pal: str) -> Token:
    tok = Token(valor=pal, tipo="Q-NP"); tok.asignar_atributo("ES_PREGUNTA", True); return tok
def crear_token_pregunta_pp(prep: str) -> Token: return Token(valor=f"?{prep}", tipo="Q-PP")
def unir_con_aposicion(name: str) -> Token:
    tok = Token(valor=f"APP_{name}", tipo="NP"); tok.asignar_atributo("APOSICION", True); return tok
def crear_mod(tipo: str, valor: str) -> Dict[str, str]: return {"tipo": tipo, "valor": valor}
def rutina_semantica_disponible(mod: Dict) -> bool: return True
def ejecutar_semantica_mod(mod: Dict, tok: Token) -> None:
    if Config.mostrar_semantica: Config.log(f"Aplicando ({mod['tipo']} {mod['valor']}) → {tok.valor}", "SEM")
def expandir_definicion(wd: str) -> str:
    expansiones = {"boy":"PERSON(SEX=MALE,AGE=YOUNG)","girl":"PERSON(SEX=FEMALE,AGE=YOUNG)",
                   "man":"PERSON(SEX=MALE,AGE=ADULT)","woman":"PERSON(SEX=FEMALE,AGE=ADULT)",
                   "pole":"PHYSOB(SHAPE=CYLINDRICAL,RIGID=TRUE)","block":"PHYSOB(SHAPE=RECTANGULAR,MASS>0)",
                   "rope":"PHYSOB(SHAPE=FLEXIBLE,TENSILE=TRUE)","wall":"PHYSOB(SHAPE=PLANAR,STATIC=TRUE,FIXED=TRUE)"}
    return expansiones.get(wd.lower(), "")
def obtener_sframe_expansion(exp: str) -> str:
    if "PERSON" in exp: return "PERSON"
    elif "PHYSOB" in exp: return "PHYSOB"
    return "PHYSENT"
def obtener_mods_expansion(exp: str) -> List[Dict]:
    mods = []
    if "SEX=MALE" in exp: mods.append(crear_mod("SEX", "MALE"))
    elif "SEX=FEMALE" in exp: mods.append(crear_mod("SEX", "FEMALE"))
    if "AGE=YOUNG" in exp: mods.append(crear_mod("AGE", "YOUNG"))
    elif "AGE=ADULT" in exp: mods.append(crear_mod("AGE", "ADULT"))
    if "RIGID=TRUE" in exp: mods.append(crear_mod("RIGID", "TRUE"))
    if "STATIC=TRUE" in exp: mods.append(crear_mod("STATIC", "TRUE"))
    return mods
def identificar_referente_pron(pal: str) -> str: return f"REF_{pal.upper()}"
def emparejar_pronombre(pal: str) -> Optional[str]:
    return "REF_ULTIMO" if _modelo_objetos else None
def es_plural(referente: str) -> bool: return False
def obtener_token_actual() -> str: return "TOKEN_ACTUAL"

def avanzar_token() -> None:
    if Config.mostrar_tokens: Config.log("→ Avanzando al siguiente token", "SYN")

# ✅ CORRECCIÓN CRÍTICA: hay_verbo con estado para evitar bucle infinito en grupo_verbal
def hay_verbo_en_posicion() -> bool:
    global _verbo_llamado
    if _verbo_llamado:
        _verbo_llamado = False  # Reset para siguiente análisis
        return False
    _verbo_llamado = True
    return True

def hay_adverbio() -> bool: return False
def hay_verbo_previo_separado() -> bool: return False
def obtener_verbo_previo() -> str: return "VB_PREVIO"
def determinar_voz_pasiva(auxiliares: List[str]) -> bool:
    return any(a.lower() in {"be","been","being","was","were"} for a in auxiliares)
def asignar_transitividad(tok: Token, vb: str) -> None:
    transitivos = {"lift","push","pull","exert","apply","hold","move"}
    tipo = "TRANS" if vb.lower() in transitivos else "INTRANS"
    tok.asignar_atributo("TRANS", tipo)
def es_imperativo(np_hd: Token, es_preg: bool) -> bool: return not es_preg
def obtener_pp_en_hold() -> Optional[str]: return None
def puede_adjuntarse_pp(pp: str, tok: Token) -> bool: return True
def adjuntar_pp(tok: Token, pp: str) -> None:
    Config.log(f"Adjuntada {pp} a {tok.valor}", "SYN")
def limpiar_hold() -> None: Config.log("HOLD limpiado", "SYN")
def hay_infinitivo_objeto() -> bool: return False
def analizar_frase_verbal_infinitiva() -> Optional[Token]:
    return Token(valor="INF", tipo="VP-INF")
def es_pregunta() -> bool: return False
def recolectar_resto_grupo_pregunta(tok: Token) -> None: pass
def hay_predicado_nominal() -> bool: return False
def hay_predicado_adjetival() -> bool: return False
def obtener_adjetivo_pred() -> str: return "ADJ_PRED"
def es_clause_dependiente(tok: Token) -> bool:
    return tok.obtener_atributo("DCLAUSE") is not None
def solo_contiene_verbo(tok: Token) -> bool: return False
def es_frase_verbal_compuesta() -> bool: return False
def sustituir_suj_obj_desde_fv_previo(tok: Token) -> None: pass
def obtener_pp_cache(entrada: str) -> Optional[str]: return _pp_cache.get(entrada)
def guardar_pp_cache(entrada: str, resultado: str) -> None: _pp_cache[entrada] = resultado
def aplicar_test_semantico_pp(pp: str, tok: Optional[Token]) -> bool: return True
def obtener_preposicion() -> str: return "en"
def hay_medicion_previa_en_contexto() -> bool: return False
def obtener_medicion_contexto() -> str: return ""
def combinar_medicion_con_pp(med: str, prep: str, np: Token) -> Token:
    np.asignar_atributo("MEDICION", f"{med} {prep}"); return np
def es_pp_interrogativa(prep: str) -> bool: return prep.lower() in {"at","from","to"} and es_pregunta()
def ejecutar_semantica_prep(prep: str, np: Token, cab: Token) -> bool:
    if Config.mostrar_semantica: Config.log(f"Semántica de '{prep}' sobre {cab.valor}", "SEM")
    return True
def guardar_pp_diferida(tok: Token, prep: str, np: Token) -> None:
    pps = tok.obtener_atributo("PPS", [])
    if not isinstance(pps, list): pps = []
    pps.append(f"{prep}:{np.valor}")
    tok.asignar_atributo("PPS", pps)
def obtener_pps_diferidas(tok: Token) -> List[str]:
    pps = tok.obtener_atributo("PPS", [])
    return pps if isinstance(pps, list) else []
def obtener_prep(pp_str: str) -> str:
    return pp_str.split(":")[0] if ":" in pp_str else pp_str
def obtener_np_de_pp(pp_str: str) -> str:
    return pp_str.split(":")[1] if ":" in pp_str else pp_str
def obtener_siguiente_entrada() -> str: return "ENTRADA_SIGUIENTE"
def hay_conjuncion() -> bool: return False
def comienza_con_preposicion(entrada: str) -> bool:
    preps = {"at","in","on","from","to","by","with","for","of"}
    primera = entrada.strip().lower().split()[0] if entrada.strip().split() else ""
    return primera in preps
def obtener_clase_semantica(tok: Token) -> ClaseSemantica:
    sframe = tok.obtener_atributo("SFRAME")
    mapping = {"PERSON":ClaseSemantica.PERSON,"MEASU":ClaseSemantica.MEASU,
               "LOCNAME":ClaseSemantica.LOCNAME,"ATTRNAME":ClaseSemantica.ATTRNAME}
    return mapping.get(sframe, ClaseSemantica.PHYSOB)
def modificador_es_of(mods: List[Dict]) -> bool:
    return any(m["tipo"]=="PREP" and m["valor"]=="of" for m in mods)
def contiene_ambos(mods: List[Dict]) -> bool:
    return any(m["tipo"]=="QNTFR" and m["valor"]=="BOTH" for m in mods)
def recolectar_modificadores_previos() -> List[Dict]: return []
def eliminar_nulladj(mods: List[Dict]) -> List[Dict]:
    nulladj = {"tapering","wooden","rigid","smooth"}
    return [m for m in mods if m.get("valor","").lower() not in nulladj]
def agregar_modificador_contexto(mod: Dict) -> None: pass
def recolectar_modificadores_vp(tok: Token) -> None: pass
def obtener_candidatos_modelo(sframe: str) -> List[str]:
    return [k for k,v in _modelo_objetos.items() if v.get("SFRAME")==sframe]
def coincide_referente(tok: Token, candidato: str) -> bool:
    obj = _modelo_objetos.get(candidato, {})
    return tok.valor.lower() in candidato.lower() or tok.obtener_atributo("NAME")==candidato
def crear_obj_modelo(tok: Token) -> str:
    rfnt = f"OBJ_{len(_modelo_objetos)+1}"
    _modelo_objetos[rfnt] = {"SFRAME":tok.obtener_atributo("SFRAME","PHYSOB"),
                             "NAME":tok.valor,"atributos":dict(tok.atributos)}
    return rfnt
def ejecutar_semantica_geoname(tok: Token, mods: List[Dict]) -> None:
    if Config.mostrar_semantica: Config.log(f"Semántica geoname aplicada a {tok.valor}", "SEM")
def ejecutar_rutina_verbo(verbo: str, tok: Token) -> None:
    if Config.mostrar_semantica: Config.log(f"Rutina semántica de '{verbo}' ejecutada", "SEM")
def tiene_dclause(tok: Token) -> bool:
    return tok.obtener_atributo("DCLAUSE") is not None
def determinar_sframe_verbo(verbo: str, tok: Token) -> str:
    verbos_movimiento = {"move","slide","fall","rise","rotate"}
    verbos_fuerza = {"exert","apply","push","pull","lift"}
    if verbo.lower() in verbos_movimiento: return "MOTION"
    elif verbo.lower() in verbos_fuerza: return "FORCE"
    return "ACCION"
def obtener_unidad_medicion() -> str: return "ft"
def precede_preposicion_relativa() -> bool: return False
def es_modificador_de_sustantivo() -> bool: return False
def hay_fn_en_aposicion() -> bool: return False

# ============================================================
#  PUNTO DE ENTRADA
# ============================================================

def main():
    print("\n" + "🧠" * 30)
    print("  ISAAC — Sistema de Comprensión de Lenguaje Natural")
    print("  Versión Python Interactiva 1.0-corregida")
    print("🧠" * 30 + "\n")
    try:
        isaac_principal()
    except KeyboardInterrupt:
        print("\n\n  ⚠️  Ejecución interrumpida por usuario.")
        print("  👋 ¡Hasta luego!")
    except Exception as e:
        print(f"\n\n  ❌ Error inesperado: {type(e).__name__}: {e}")
        print("  💡 Revisa la consola para más detalles.")
        if Config.nivel_log.value >= NivelLog.DEBUG.value:
            traceback.print_exc()
        if Config.modo != ModoEjecucion.AUTO:
            input("\n  [Presiona ENTER para salir...]")
    finally:
        if Config.historial:
            try:
                with open("isaac_log.txt", "w", encoding="utf-8") as f:
                    for entrada in Config.historial:
                        f.write(json.dumps(entrada, ensure_ascii=False) + "\n")
                print(f"\n  📄 Historial guardado en 'isaac_log.txt'")
            except:
                pass

if __name__ == "__main__":
    main()