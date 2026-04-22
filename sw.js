self.addEventListener("install", (event) => { 
    console.log("SW instalado");
    self.skipWaiting();
});

self.addEventListener("activate", (event) => { 
    console.log("SW activado");
    return self.clients.claim();
});

self.addEventListener("fetch", (event) => { 
    console.log("SW interceptando: ", event.request.url);
});