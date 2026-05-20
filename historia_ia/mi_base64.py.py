import tkinter as tk
from tkinter import filedialog, messagebox, ttk
import base64
import mimetypes
import os
import sys

# Verificar que el módulo base64 es el correcto
if not hasattr(base64, 'b64encode'):
    messagebox.showerror(
        "Error de configuración",
        "❌ Conflicto de nombres detectado.\n\n"
        "Tienes un archivo llamado 'base64.py' en esta carpeta.\n"
        "Por favor, renómbralo o elimínalo y vuelve a ejecutar."
    )
    sys.exit(1)

# Mapeo explícito de MIME para mayor precisión
MIME_MAP = {
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.bmp': 'image/bmp',
    '.ico': 'image/x-icon',
    '.tiff': 'image/tiff', '.tif': 'image/tiff',
    '.avif': 'image/avif',
    '.heic': 'image/heic', '.heif': 'image/heif'
}

def obtener_mime(ruta):
    ext = os.path.splitext(ruta)[1].lower()
    mime = MIME_MAP.get(ext)
    if not mime:
        mime, _ = mimetypes.guess_type(ruta)
    if not mime or not mime.startswith('image/'):
        mime = 'application/octet-stream'
    return mime

def main():
    root = tk.Tk()
    root.withdraw()  # Oculta ventana principal vacía

    # 1️⃣ Selector de archivos
    ruta = filedialog.askopenfilename(
        title="Selecciona una imagen",
        filetypes=[
            ("Imágenes soportadas", "*.jpg *.jpeg *.png *.gif *.webp *.svg *.bmp *.ico *.tiff *.tif *.avif *.heic *.heif"),
            ("Todos los archivos", "*.*")
        ]
    )
    if not ruta:
        print("⚠️ Operación cancelada por el usuario.")
        return

    try:
        # 2️⃣ Lectura y codificación
        with open(ruta, 'rb') as f:
            datos = f.read()

        # Usar base64.b64encode() correctamente
        b64 = base64.b64encode(datos).decode('utf-8')
        mime = obtener_mime(ruta)
        resultado = f"{mime};base64,{b64}"

        # 3️⃣ Ventana de resultados
        win = tk.Toplevel(root)
        win.title("✅ Conversión Base64 Completada")
        win.geometry("700x480")
        win.resizable(True, True)

        # Info del archivo
        info_frm = ttk.Frame(win)
        info_frm.pack(fill=tk.X, padx=10, pady=5)
        ttk.Label(info_frm, text=f"📁 {os.path.basename(ruta)}", font=("Arial", 10, "bold")).pack(side=tk.LEFT)
        ttk.Label(info_frm, text=f"📏 {len(datos):,} bytes | 🌐 {mime}", font=("Arial", 10)).pack(side=tk.RIGHT)

        # Área de texto con scroll
        txt_frame = ttk.Frame(win)
        txt_frame.pack(expand=True, fill=tk.BOTH, padx=10, pady=5)

        txt = tk.Text(txt_frame, wrap=tk.WORD, font=("Consolas", 9), state=tk.DISABLED)
        txt.config(state=tk.NORMAL)
        txt.insert("1.0", resultado)
        txt.config(state=tk.DISABLED)
        
        scroll = ttk.Scrollbar(txt_frame, orient=tk.VERTICAL, command=txt.yview)
        txt.config(yscrollcommand=scroll.set)
        
        txt.pack(side=tk.LEFT, expand=True, fill=tk.BOTH)
        scroll.pack(side=tk.RIGHT, fill=tk.Y)

        # Botones
        btn_frm = ttk.Frame(win)
        btn_frm.pack(pady=5)

        def copiar():
            win.clipboard_clear()
            win.clipboard_append(resultado)
            win.update()
            messagebox.showinfo("Éxito", "📋 ¡Código Base64 copiado al portapapeles!")

        ttk.Button(btn_frm, text="📋 Copiar", command=copiar).pack(side=tk.LEFT, padx=5)

        def guardar():
            path = filedialog.asksaveasfilename(
                defaultextension=".txt",
                filetypes=[("Texto", "*.txt")],
                title="Guardar Base64 como..."
            )
            if path:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(resultado)
                messagebox.showinfo("Guardado", f"✅ Archivo guardado en:\n{path}")

        ttk.Button(btn_frm, text="💾 Guardar .txt", command=guardar).pack(side=tk.LEFT, padx=5)

        win.mainloop()

    except PermissionError:
        messagebox.showerror("Permiso denegado", "No se pudo leer el archivo. Verifica permisos o si está siendo usado por otro programa.")
    except Exception as e:
        messagebox.showerror("Error inesperado", f"No se pudo procesar la imagen:\n{e}")

if __name__ == "__main__":
    main()