# Referente: qué es Linux, de @rick.theengineer

Análisis hecho sobre el archivo que pasó Jeremy (`Downloads/b.mp4`, copiado en `out/referente.mp4`), sin el reproductor incrustado: la voz transcrita con whisper.cpp (`out/referente-transcripcion.csv`), tres hojas de cuadros cada 3 s (`out/referente-hoja1.jpg` a `hoja3.jpg`) y la cuadrícula de 12 cuadros del aspecto (`out/referente-cuadros.jpg`). Todo queda en `out/`, que no entra en git: es de otra cuenta.

## Ficha

- **Duración:** 147,1 s, 720×1280, 30 fps. `target` 147 (±10 %: 132 a 162 s). Formato `largo`.
- **Idioma:** inglés, unas 400 palabras (2,7 por segundo). En español saldrán más: hará falta subir el `tempo` (hasta 1,4) o recortar palabras sin perder pasos.
- **Tesis:** Linux no es un sistema operativo sino un núcleo (kernel); las distribuciones lo empaquetan con herramientas. No hace falta memorizar cientos de comandos: con 7 conceptos (núcleo, distribución, shell, sistema de archivos, permisos, procesos y gestores de paquetes) todo, del VPS a Docker y la nube, tiene sentido.
- **Recurso central:** un cubo de alambre brillante (el kernel) en el centro de un mundo de holograma verde fósforo, que se va rodeando de piezas hasta formar el "modelo mental" del cierre.

## Aspecto

- **Fondo:** negro con un piso de grilla verde en perspectiva y niebla verde en el horizonte. Todo es monocromo verde fósforo (#3CFF8A aprox.), con brillo (glow). Blanco solo en el texto principal; rojo solo para "Permission denied"; ámbar solo en el sello ROOT.
- **HUD de capítulos** (desde 0:20): fila de pestañas arriba (KERNEL, DISTRO, FILES, SHELL, PERMS, PROCS, PKGS) con la activa encendida, y a la derecha "0N · NOMBRE".
- **Presentador:** Rick de cuerpo entero, abajo a la izquierda, desde 0:20 hasta el clímax. Aparece en un anillo de luz.
- **Subtítulos:** caja con borde verde, centrada, en mayúsculas y minúsculas monoespaciadas, a 3/4 de altura, con palabras clave en verde.
- **Títulos:** monoespaciados, centrados arriba, con glow ("LINUX?", "KERNEL", "SERVERS", "THE MENTAL MODEL", "7 CORE CONCEPTS").
- **Objetos 3D:** cubo-kernel de alambre, servidor en rack, PC retro de los 80 (render 3D verde), cajas de alambre con trazos discontinuos (distros), árbol de carpetas en placas, barras 3D de CPU, ciudad de servidores.
- **Densidad:** media; un objeto protagonista y 2 a 4 rótulos chicos. Terminales oscuras con texto verde para los comandos.

## Estructura, con tiempos del original

| s | Beat | Lo que se ve |
|---|---|---|
| 0 a 4 | Gancho: "¿Qué es Linux exactamente?"; corre la mayoría de internet, cada Android y casi todo servidor en la nube | Pingüino arriba; "WHAT EXACTLY IS LINUX?"; cubo de alambre girando; un globo de alambre ("THE INTERNET"), un rack y un teléfono Android alrededor |
| 4 a 9 | Viene en cientos de versiones: Ubuntu, Debian, Fedora, Arch, Kali | "HUNDREDS OF VERSIONS" con lluvia de pixeles; logos de Ubuntu, Debian y Fedora en fichas |
| 9 a 14 | Empezó en 1991 con un estudiante frustrado en Finlandia que quería Unix | "1991" enorme; línea de tiempo 1969 / 1991 / 2008 / 2013 / Today; "UNIX" con un gabinete de mainframe |
| 14 a 19 | Unix era carísimo; hizo el suyo y lo compartió gratis: Linus Torvalds | PC retro 3D verde; tarjeta con foto de Linus ("LINUS · 2003") y "LINUS TORVALDS_" tipeado |
| 19 a 23 | ¿Por qué tantas versiones? Linux es técnicamente un kernel | Entra Rick en un anillo; el cubo grande al centro |
| 23 a 33 | El kernel es el núcleo del sistema: memoria, procesos, hardware; deja a las apps hablar con la máquina; el puente entre software y hardware | "KERNEL · THE CORE OF THE OPERATING SYSTEM"; rótulos PROCESSES y MEMORY; apps (Firefox, VS Code, Spotify, VLC) arriba conectadas al cubo |
| 33 a 47 | Un kernel solo no es un sistema completo: faltan herramientas, librerías y apps; eso son las distribuciones; Ubuntu, Debian, Fedora y Arch comparten kernel con distinto software y filosofía | "A KERNEL ALONE IS NOT AN OS"; placas TOOLS y KERNEL apilándose; "DISTRO = KERNEL + TOOLS + LIBRARIES + APPS"; cuatro cajas de alambre con su logo y una terminal "4 machines" donde `uname -s` da Linux en las cuatro; rótulo SAME KERNEL |
| 47 a 62 | Sistema de archivos: sin C: ni D: como en Windows; todo cuelga de una raíz "/": /home, /etc, /var, /bin | Dos discos C:\ D:\ E:\ que se apagan; una placa raíz con ramas (boot, dev, etc, home, lib, mnt, usr, var, bin) |
| 62 a 73 | La terminal: comandos en un shell como Bash o Zsh: pwd, ls, cd, mkdir, rm; cuidado, no hay papelera | Ventana "bash · linus@ubuntu" que se escribe en vivo; el árbol de carpetas reacciona (se resalta, crece projects/, se borra un archivo) |
| 73 a 83 | Permisos: leer, escribir, ejecutar; chmod los cambia y sudo da privilegios de admin; ninguna app tiene acceso total | "-rw-r--r--" enorme con OWNER / GROUP / OTHERS; terminal con `chmod +x`, `sudo whoami` → root; sello ámbar ROOT; `cat /etc/shadow` → "Permission denied" en rojo con una grilla roja |
| 83 a 98 | Procesos: cada app es un proceso; ps los lista, top muestra CPU y memoria, kill los detiene; los servicios los maneja systemd con systemctl (nginx, SSH) | Fila de cubos (procesos); terminal `ps`; barras 3D de CPU que crecen (python3 alta); `kill 2041` tacha la fila; `systemctl status nginx` → active; PID 1 conectado a los servicios |
| 98 a 108 | Paquetes: apt en Ubuntu y Debian, dnf en Fedora, pacman en Arch; descargan, resuelven dependencias y actualizan | Tres cajas con logo y su comando (`apt install nginx`, `dnf install nginx`, `pacman -S nginx`); un REPOSITORY flotando arriba; "ALL UP TO DATE" |
| 108 a 123 | Donde importa: servidores; la mayoría de la nube corre en Linux (web, bases de datos, contenedores); Docker comparte el kernel del host y por eso es liviano; Kubernetes, nube y DevOps | "SERVERS" con logos de AWS, Google Cloud y Azure; ciudad de racks; fichas WEB (nginx) y DATABASE (Postgres); "TOP500 SUPERCOMPUTERS: 500 OF 500 RUN LINUX"; plataforma DOCKER con contenedores (Python, Node) sobre el cubo; terminal `docker run ubuntu uname -s`; KUBERNETES |
| 123 a 136 | El modelo mental: el kernel maneja el hardware, la distro lo empaqueta, el shell habla con el sistema, el sistema de archivos ordena, los permisos controlan, los procesos corren apps y los paquetes las instalan | "THE MENTAL MODEL": el cubo al centro y alrededor, uno por uno, pkg, shell `>_`, HARDWARE, FILE SYSTEM, PROCESSES, candado; la pestaña del HUD avanza con cada uno |
| 136 a 147 | No hace falta memorizar cientos de comandos; con estos conceptos, del VPS a Docker y la nube todo tiene sentido | Nube de comandos (sed, kill, mkdir, cd...) que se dispersa; "7 CORE CONCEPTS"; PC retro con chips VPS / DOCKER / THE CLOUD; en la pantalla, un popup "HAVE YOU TRIED LINUX YET? YES / NO" y una mano de alambre que toca YES |

## Cuadros del aspecto

0, 9, 18, 24, 39, 54, 63, 78, 87, 99, 114, 141 (en `out/referente-cuadros.jpg`, 4 por fila).

## Lo que no se copia

- Rick (el personaje) y su anillo de entrada: va el avatar de @jacket.dev.
- La foto de Linus Torvalds: es de un tercero (ver la puerta A).
- Ninguna frase textual.

## Datos del referente

Solo estos pueden ir en pantalla: Linux nace en 1991, Linus Torvalds, Finlandia, Unix caro; distros Ubuntu, Debian, Fedora, Arch, Kali; la línea 1969 / 1991 / 2008 / 2013 / hoy; comandos pwd, ls, cd, mkdir, rm, chmod, sudo, ps, top, kill, systemctl; systemd; nginx, SSH; apt, dnf, pacman; Docker, Kubernetes; "500 de 500 supercomputadoras TOP500 corren Linux"; AWS, Google Cloud, Azure.
