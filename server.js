constante {crear servidor} = requerir ("nodo:http");
constante {leer archivo} = requerir ("node:fs/promises");
constante {unirse} = requerir ("nodo:ruta");
constante tipo = nuevo Mapa ([
    ["index.html", "text/html; charset=utf-8"],
    ["recadoscolor.css", "text/css; charset=utf-8"],
    ["recados.txt", "text/plain; charset=utf-8"]
]);
crear servidor (async (solicitud, respuesta) =>{
    const {url, metodo} = solicitud;
    if (metodo === "GET") {
        const ruta = solicitud.URL.dividir ("?")[0];
        const archivo = ruta === "/"¿"index.html":ruta.rebanada(1)
        const tipoContenido = tipo.obtener (archivo);
        si (¡tipo){
            respuesta.escribirEncabezado(404).fin("Archivo no encontrado");
        devolver;
        }
        intentar {
            const contenido = esperar leer archivo(unirse(__dirname,archivo));
            respuesta.escribirEncabezado(200,{"Tipo de contenido":tipoContenido}).fin(contenido);
        } atrapar {
            respuesta.escribirEncabezado(500).fin (Error al leer el archivo");
            }
        }
        }).escuchar(3000, "127.0.0.1");