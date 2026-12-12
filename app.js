import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB3Ln0rqNxMECfoiLNxOzPGqN7NxcZKLIQ",
    authDomain: "ocre-cafe.firebaseapp.com",
    projectId: "ocre-cafe",
    storageBucket: "ocre-cafe.firebasestorage.app",
    messagingSenderId: "126999537297",
    appId: "1:126999537297:web:7378cf2d58fb2b56fd0130"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================================
// CATÁLOGO COMPLETO (COMPARTIDO POR LAS 3 PÁGINAS)
// ==========================================
const TOPPINGS_DULCES = ["Plátano", "Fresa", "Durazno", "Kiwi", "Nuez", "Oreo", "Chispas chocolate", "Cranky", "Chocoretas", "Lunetas", "Coco rallado", "Zarzamoras", "Frambuesas"];
const MERMELADAS_DULCES = ["Nutella", "Frutos rojos", "Fresa", "Crema de cacahuate", "Cajeta"];
const JARABES_ARRIBA = ["Hershey's arriba", "Lechera arriba"];

const CATALOGO_DEFAULT = [
    // TACOS
    { id: "taco-cecina", cat: "tacos", nombre: "Taco de Cecina", precio: 25, desc: "Tortilla recién hecha con cecina asada.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "taco-enchilada", cat: "tacos", nombre: "Taco de Enchilada", precio: 25, desc: "Carne enchilada al comal.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "taco-longaniza", cat: "tacos", nombre: "Taco de Longaniza", precio: 25, desc: "Longaniza doradita.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "taco-chistorra", cat: "tacos", nombre: "Taco de Chistorra", precio: 25, desc: "Chistorra jugosa al grill.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "taco-suadero", cat: "tacos", nombre: "Taco de Suadero", precio: 25, desc: "Suadero suave y bien cocido.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "taco-tripa", cat: "tacos", nombre: "Taco de Tripa", precio: 25, desc: "Tripa doradita al gusto.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },

    // CARNITAS
    { id: "car-maciza", cat: "carnitas", nombre: "Taco Carnitas Maciza", precio: 25, desc: "Pura carne magra jugosa.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-surtido", cat: "carnitas", nombre: "Taco Carnitas Surtido", precio: 25, desc: "Combinación tradicional de carnitas.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-brazuelo", cat: "carnitas", nombre: "Taco de Brazuelo", precio: 25, desc: "Corte suave y jugoso.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-cuero", cat: "carnitas", nombre: "Taco de Cuero", precio: 25, desc: "Cuerito suave estilo tradicional.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-cabeza", cat: "carnitas", nombre: "Taco de Cabeza", precio: 25, desc: "Suave carne de cabeza al vapor.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-nana", cat: "carnitas", nombre: "Taco de Nana", precio: 25, desc: "Corte especial tradicional.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },
    { id: "car-buche", cat: "carnitas", nombre: "Taco de Buche", precio: 25, desc: "Buche tierno bien sazonado.", grupos: [{ titulo: "Verdura", tipo: "check", items: ["Con Cilantro", "Con Cebolla"] }], activo: true },

    // FRAPPES
    { id: "frap-oreo", cat: "frappes", nombre: "Frappe Oreo", precio: 65, desc: "Cremoso con trozos de galleta Oreo.", grupos: [], activo: true },
    { id: "frap-nutella", cat: "frappes", nombre: "Frappe Nutella", precio: 70, desc: "Cremoso de avellanas y cacao.", grupos: [], activo: true },
    { id: "frap-mazapan", cat: "frappes", nombre: "Frappe Mazapán", precio: 65, desc: "Sabor cacahuate tostado.", grupos: [], activo: true },
    { id: "frap-frutos", cat: "frappes", nombre: "Frappe Frutos Rojos", precio: 65, desc: "Refrescante mezcla de berries.", grupos: [], activo: true },
    { id: "frap-fresa", cat: "frappes", nombre: "Frappe Fresa", precio: 65, desc: "Dulce mezcla natural de fresa.", grupos: [], activo: true },
    { id: "frap-frappuchino", cat: "frappes", nombre: "Frappuchino", precio: 60, desc: "El clásico café frío batido.", grupos: [], activo: true },
    { id: "frap-moka", cat: "frappes", nombre: "Frappe Moka", precio: 65, desc: "Café frío con chocolate.", grupos: [], activo: true },
    { id: "frap-rompope", cat: "frappes", nombre: "Frappe Rompope", precio: 65, desc: "Toque tradicional dulce.", grupos: [], activo: true },
    { id: "frap-cajeta", cat: "frappes", nombre: "Frappe Cajeta", precio: 65, desc: "Cremoso con cajeta artesanal.", grupos: [], activo: true },

    // BEBIDAS CALIENTES
    { id: "beb-expresso", cat: "calientes", nombre: "Expresso", precio: 35, desc: "Carga intensa de café puro.", grupos: [], activo: true },
    { id: "beb-americano", cat: "calientes", nombre: "Americano", precio: 40, desc: "Clásico aromático y equilibrado.", grupos: [], activo: true },
    { id: "beb-capuccino", cat: "calientes", nombre: "Capuccino", precio: 50, desc: "Espresso con leche espumada.", grupos: [], activo: true },
    { id: "beb-latte", cat: "calientes", nombre: "Latte", precio: 50, desc: "Espresso suave con leche cremosa.", grupos: [], activo: true },
    { id: "beb-mokaccino", cat: "calientes", nombre: "Mokaccino", precio: 55, desc: "Espresso con chocolate y espuma.", grupos: [], activo: true },
    { id: "beb-afoggato", cat: "calientes", nombre: "Afoggato", precio: 60, desc: "Helado de vainilla con espresso caliente.", grupos: [], activo: true },
    { id: "beb-matcha", cat: "calientes", nombre: "Matcha", precio: 60, desc: "Té verde japonés cremoso.", grupos: [], activo: true },
    { id: "beb-chocolate", cat: "calientes", nombre: "Chocolate Caliente", precio: 50, desc: "Chocolate calientito estilo casero.", grupos: [{ titulo: "Elige una opción", tipo: "radio", items: ["Con Crema", "Sin Crema"] }], activo: true },
    { id: "beb-te", cat: "calientes", nombre: "Té / Infusión", precio: 35, desc: "Infusión caliente reconfortante.", grupos: [{ titulo: "Elige el sabor", tipo: "radio", items: ["Manzanilla", "Limón", "Canela / Manzana", "Frutos Rojos"] }], activo: true },

    // CAFETERÍA - SALADOS
    { id: "caf-ham-sencilla", cat: "salados", icon: "fa-burger", badge: "Personaliza ingredientes", nombre: "Hamburguesa Sencilla", precio: 70, desc: "Jugosa carne a la parrilla con quesos y vegetales frescos.", grupos: [{ titulo: "Selecciona tus ingredientes", tipo: "check", items: ["Queso Oaxaca", "Queso Amarillo", "Cebolla", "Champiñón", "Pepinillo", "Jitomate", "Lechuga", "Chiles"] }], activo: true },
    { id: "caf-ham-hawaiana", cat: "salados", icon: "fa-burger", badge: "Especial Hawaiana", nombre: "Hamburguesa Hawaiana", precio: 85, desc: "Con piña asada, jamón, tocino y queso manchego.", grupos: [{ titulo: "Selecciona tus ingredientes", tipo: "check", items: ["Tocino", "Tocineta", "Queso Manchego", "Piña", "Jamón"] }], activo: true },
    { id: "caf-sincronizadas", cat: "salados", icon: "fa-cheese", badge: "Bien doraditas", nombre: "Sincronizadas", precio: 55, desc: "Tortillas rellenas de quesos fundidos y jamón.", grupos: [{ titulo: "Selecciona tus ingredientes", tipo: "check", items: ["Tocino", "Tocineta", "Queso Amarillo", "Queso Oaxaca", "Jamón", "Jitomate", "Cebolla", "Chiles"] }], activo: true },
    { id: "caf-salchipulpos", cat: "salados", icon: "fa-hotdog", badge: "Botana", nombre: "Salchipulpos", precio: 45, desc: "Crujientes salchipulpos dorados.", grupos: [{ titulo: "Aderezos", tipo: "check", items: ["Cátsup", "Queso líquido", "Salsa Valentina"] }], activo: true },
    { id: "caf-papas", cat: "salados", icon: "fa-bowl-food", badge: "Crujientes", nombre: "Papas a la Francesa", precio: 50, desc: "Orden de papas doraditas al momento.", grupos: [{ titulo: "Elige acompañamiento", tipo: "check", items: ["Queso", "Cátsup"] }], activo: true },
    { id: "caf-salchipapas", cat: "salados", icon: "fa-utensils", badge: "Combinado", nombre: "Salchipapas", precio: 60, desc: "Papas a la francesa combinadas con salchicha dorada.", grupos: [{ titulo: "Elige acompañamiento", tipo: "check", items: ["Queso", "Cátsup"] }], activo: true },

    // CAFETERÍA - DULCES
    { id: "caf-crepa-dulce", cat: "dulces", icon: "fa-stroopwafel", badge: "1 Mermelada + Queso Crema + 1 Topping + Jarabe", nombre: "Crepa Dulce", precio: 65, desc: "Incluye queso crema, 1 mermelada, 1 topping y jarabe. Topping extra +$5.", grupos: [
        { titulo: "Base Incluida", tipo: "check", items: ["Con Queso Crema"] },
        { titulo: "1. Elige 1 Mermelada", tipo: "radio", items: MERMELADAS_DULCES },
        { titulo: "2. Elige Toppings (1° incluido, extras +$5)", tipo: "topping_extra", items: TOPPINGS_DULCES },
        { titulo: "3. Especial con costo extra", tipo: "helado_extra", items: ["Bola de helado (+$10)"] },
        { titulo: "4. Jarabe arriba (elige 1)", tipo: "radio", items: JARABES_ARRIBA }
    ], activo: true },
    { id: "caf-crepa-salada", cat: "dulces", icon: "fa-stroopwafel", badge: "Jamón y Pepperoni", nombre: "Crepa Salada", precio: 65, desc: "Crepa doradita rellena de ingredientes salados y queso crema.", grupos: [
        { titulo: "Base", tipo: "check", items: ["Con Queso Crema"] },
        { titulo: "Ingredientes Salados", tipo: "check", items: ["Jamón", "Pepperoni"] },
        { titulo: "Topping Salado", tipo: "check", items: ["Piña"] }
    ], activo: true },
    { id: "caf-marquesita", cat: "dulces", icon: "fa-scroll", badge: "1 Mermelada + Queso Crema + 1 Topping + Jarabe", nombre: "Marquesitas", precio: 60, desc: "Crujiente barquillo enrollado. 1° topping incluido, extras +$5.", grupos: [
        { titulo: "Base Incluida", tipo: "check", items: ["Con Queso Crema", "Con Queso de Bola"] },
        { titulo: "1. Elige 1 Mermelada", tipo: "radio", items: MERMELADAS_DULCES },
        { titulo: "2. Elige Toppings (1° incluido, extras +$5)", tipo: "topping_extra", items: TOPPINGS_DULCES },
        { titulo: "3. Jarabe arriba (elige 1)", tipo: "radio", items: JARABES_ARRIBA }
    ], activo: true },
    { id: "caf-hotcakes", cat: "dulces", icon: "fa-layer-group", badge: "1 Topping + Jarabe incluidos", nombre: "Hotcakes", precio: 60, desc: "Esponjosos hotcakes recién hechos. 1° topping incluido, extras +$5.", grupos: [
        { titulo: "1. Elige Toppings (1° incluido, extras +$5)", tipo: "topping_extra", items: TOPPINGS_DULCES },
        { titulo: "2. Jarabe arriba (elige 1)", tipo: "radio", items: JARABES_ARRIBA }
    ], activo: true },
    { id: "caf-minidonas", cat: "dulces", icon: "fa-ring", badge: "Orden 8 piezas", nombre: "Mini Donas (8 pzs)", precio: 55, desc: "8 mini donas calientitas. 1 topping y jarabe incluidos.", grupos: [
        { titulo: "1. Elige 1 Topping", tipo: "radio", items: TOPPINGS_DULCES },
        { titulo: "2. Jarabe arriba (elige 1)", tipo: "radio", items: JARABES_ARRIBA }
    ], activo: true },
    { id: "caf-churros", cat: "dulces", icon: "fa-wand-magic-sparkles", badge: "Rellenos al gusto", nombre: "Churros Rellenos", precio: 45, desc: "Crujientes churros rellenos recién hechos.", grupos: [
        { titulo: "Elige tu relleno", tipo: "radio", items: ["Hershey's", "Lechera", "Mermelada de Fresa", "Mermelada Frutos Rojos", "Cajeta"] }
    ], activo: true }
];

let catalogo = [...CATALOGO_DEFAULT];
let estadoMesas = {};

// Carrito compartido entre index.html, tacos.html y carnitas.html
let carrito = JSON.parse(localStorage.getItem("ocre_carrito") || "[]");
function guardarCarritoLocal() {
    localStorage.setItem("ocre_carrito", JSON.stringify(carrito));
}

// ==========================================
// DETECCIÓN AUTOMÁTICA: NFC (?mesa=X) vs LINK NORMAL (CASA)
// ==========================================
const params = new URLSearchParams(window.location.search);
const mesaRaw = params.get("mesa");
const mesaUrl = mesaRaw ? mesaRaw.replace(/\D/g, "") : null; // Limpia cualquier texto extra y deja solo el número

// Si trae ?mesa= en la URL, es tarjeta NFC -> modo "mesa". Si NO trae, es link normal -> modo "casa".
let modoPedido = mesaUrl ? "mesa" : "casa";

const selectMesa = document.getElementById("selectMesa");
if (selectMesa && mesaUrl) {
    // Si el número de mesa no existe en el <select>, lo crea automáticamente para que nunca salga vacío
    if (!Array.from(selectMesa.options).some(opt => opt.value === mesaUrl)) {
        const opt = document.createElement("option");
        opt.value = mesaUrl;
        opt.textContent = `Mesa ${mesaUrl}`;
        selectMesa.appendChild(opt);
    }
    selectMesa.value = mesaUrl;
    selectMesa.disabled = true; // Bloquea el selector para que no cambien de mesa
}

// Propaga ?mesa=X a los botones de Cafetería / Tacos / Carnitas si venían de NFC
document.querySelectorAll("a.page-switch").forEach(link => {
    const url = new URL(link.getAttribute("href"), window.location.href);
    if (mesaUrl) {
        url.searchParams.set("mesa", mesaUrl);
    } else {
        url.searchParams.delete("mesa");
    }
    link.setAttribute("href", url.pathname + url.search);
});

window.seleccionarModo = (modo) => {
    modoPedido = modo;

    // Ocultar los botones de cambio manual para que mande 100% el link NFC o el link normal
    const pills = document.querySelector(".mode-pills");
    const delToggle = document.querySelector(".delivery-toggle");
    if (pills) pills.style.display = "none";
    if (delToggle) delToggle.style.display = "none";

    document.getElementById("bloqueMesa")?.classList.toggle("hidden", modo !== "mesa");
    document.getElementById("bloqueCasa")?.classList.toggle("hidden", modo !== "casa");

    actualizarBadgeSuperior();
    verificarEstadoMesaSeleccionada();
};

function actualizarBadgeSuperior() {
    const txt = document.getElementById("mesaNumText");
    if (txt) {
        txt.textContent = modoPedido === "mesa" ? `Mesa ${mesaUrl}` : "Para Recoger";
    }
}

function verificarEstadoMesaSeleccionada() {
    const alerta = document.getElementById("alertaMesaCerrada");
    const btnEnviar = document.getElementById("btnEnviarOrden");
    if (!alerta || !btnEnviar) return;

    if (modoPedido !== "mesa") {
        alerta.classList.add("hidden");
        btnEnviar.disabled = false;
        return;
    }
    const mesaId = `mesa_${mesaUrl}`;
    const abierta = estadoMesas[mesaId] !== false;
    alerta.classList.toggle("hidden", abierta);
    btnEnviar.disabled = !abierta;
}

// ==========================================
// SINCRONIZAR PRODUCTOS Y MESAS CON FIREBASE
// ==========================================
onSnapshot(collection(db, "productos"), (snapshot) => {
    if (!snapshot.empty) {
        const firebaseMap = {};
        snapshot.docs.forEach(d => { firebaseMap[d.id] = d.data(); });
        catalogo = CATALOGO_DEFAULT.map(item => {
            if (firebaseMap[item.id]) {
                return {
                    ...item,
                    precio: firebaseMap[item.id].precio ?? item.precio,
                    activo: firebaseMap[item.id].activo ?? item.activo
                };
            }
            return item;
        });
    }
    renderMenu();
}, () => renderMenu());

onSnapshot(collection(db, "mesas"), (snapshot) => {
    snapshot.docs.forEach(d => {
        estadoMesas[d.id] = d.data().abierta !== false;
    });
    verificarEstadoMesaSeleccionada();
});

// ==========================================
// RENDERIZAR SOLO LOS CONTENEDORES DE LA PÁGINA ACTUAL
// ==========================================
function renderMenu() {
    const contenedores = {
        tacos: document.getElementById("lista-tacos"),
        carnitas: document.getElementById("lista-carnitas"),
        frappes: document.getElementById("lista-frappes"),
        calientes: document.getElementById("lista-calientes"),
        salados: document.getElementById("lista-salados"),
        dulces: document.getElementById("lista-dulces")
    };

    Object.values(contenedores).forEach(el => { if (el) el.innerHTML = ""; });

    catalogo.forEach(item => {
        if (item.activo === false) return;
        const contenedor = contenedores[item.cat];
        if (!contenedor) return;

        if (item.cat === "frappes" || item.cat === "calientes") {
            const li = document.createElement("li");
            li.className = "clickable-drink";
            li.innerHTML = `
                <div class="drink-row-top">
                    <span class="item-name"><i class="fa-solid fa-heart"></i> ${item.nombre}</span>
                    <span class="price-pill">$${item.precio} <i class="fa-solid fa-plus"></i></span>
                </div>
                <span class="item-detail">${item.desc}</span>
            `;
            li.onclick = () => abrirPersonalizacion(item);
            contenedor.appendChild(li);
        } else {
            const iconDefault = item.cat === "tacos" ? "fa-pepper-hot" : (item.cat === "carnitas" ? "fa-drumstick-bite" : "fa-utensils");
            const card = document.createElement("article");
            card.className = "food-card";
            card.innerHTML = `
                <div class="food-top-row">
                    <div class="food-icon-box">
                        <i class="fa-solid ${item.icon || iconDefault}"></i>
                    </div>
                    <div class="food-title-box" style="flex:1;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4>${item.nombre}</h4>
                            <span class="price-tag">$${item.precio}</span>
                        </div>
                        ${item.badge ? `<span class="variants-badge">${item.badge}</span>` : ""}
                    </div>
                </div>
                <p class="food-desc">${item.desc}</p>
                <button class="btn-customize" type="button">
                    <i class="fa-solid fa-list-check"></i> Personalizar y Agregar
                </button>
            `;
            card.querySelector(".btn-customize").onclick = () => abrirPersonalizacion(item);
            contenedor.appendChild(card);
        }
    });
}

// ==========================================
// MODAL DE PERSONALIZACIÓN Y EXTRAS (+$5 / +$10)
// ==========================================
let productoActual = null;
let cantidadActual = 1;

window.abrirPersonalizacion = (item) => {
    productoActual = item;
    cantidadActual = 1;

    document.getElementById("modalItemTitle").textContent = item.nombre;
    document.getElementById("modalItemPrice").textContent = `Base: $${item.precio}`;
    document.getElementById("modalItemDesc").textContent = item.desc;
    document.getElementById("itemNotes").value = "";
    document.getElementById("modalQty").textContent = "1";

    const container = document.getElementById("modalOptionsContainer");
    container.innerHTML = "";

    (item.grupos || []).forEach((grupo, gIdx) => {
        const groupDiv = document.createElement("div");
        groupDiv.style.marginBottom = "14px";
        groupDiv.innerHTML = `<p class="options-title">${grupo.titulo}:</p>`;

        const grid = document.createElement("div");
        grid.className = "checkbox-grid";

        grupo.items.forEach((op) => {
            const inputType = grupo.tipo === "radio" ? "radio" : "checkbox";
            const label = document.createElement("label");
            label.className = "checkbox-pill";
            label.innerHTML = `
                <input type="${inputType}" value="${op}" name="grupo_${gIdx}" data-tipo="${grupo.tipo}">
                <span>${op}</span>
            `;
            const inp = label.querySelector("input");
            inp.addEventListener("change", () => {
                if (inputType === "radio") {
                    grid.querySelectorAll(".checkbox-pill").forEach(p => p.classList.remove("selected"));
                }
                label.classList.toggle("selected", inp.checked);
                recalcularPrecioModal();
            });
            grid.appendChild(label);
        });

        groupDiv.appendChild(grid);
        container.appendChild(groupDiv);
    });

    recalcularPrecioModal();
    document.getElementById("customModal").classList.remove("hidden");
};

function calcularCostoUnitarioActual() {
    let precio = productoActual.precio;
    const toppingsMarcados = document.querySelectorAll('#modalOptionsContainer input[data-tipo="topping_extra"]:checked').length;
    if (toppingsMarcados > 1) precio += (toppingsMarcados - 1) * 5;
    const heladoMarcado = document.querySelectorAll('#modalOptionsContainer input[data-tipo="helado_extra"]:checked').length;
    if (heladoMarcado > 0) precio += heladoMarcado * 10;
    return precio;
}

function recalcularPrecioModal() {
    const unitario = calcularCostoUnitarioActual();
    document.getElementById("modalSubtotal").textContent = `$${unitario * cantidadActual}`;
}

window.cambiarCantidad = (delta) => {
    cantidadActual = Math.max(1, cantidadActual + delta);
    document.getElementById("modalQty").textContent = cantidadActual;
    recalcularPrecioModal();
};

window.confirmarAgregarCarrito = () => {
    const seleccionados = Array.from(document.querySelectorAll("#modalOptionsContainer input:checked")).map(el => el.value);
    const nota = document.getElementById("itemNotes").value.trim();
    const unitario = calcularCostoUnitarioActual();

    carrito.push({
        nombre: productoActual.nombre,
        precioUnitario: unitario,
        cantidad: cantidadActual,
        ingredientes: seleccionados,
        nota: nota,
        subtotal: unitario * cantidadActual
    });

    guardarCarritoLocal();
    actualizarBarraCarrito();
    cerrarModal("customModal");
};

function actualizarBarraCarrito() {
    const btn = document.getElementById("floatingCartBtn");
    if (!btn) return;
    const totalItems = carrito.reduce((acc, el) => acc + el.cantidad, 0);
    const totalDinero = carrito.reduce((acc, el) => acc + el.subtotal, 0);

    if (totalItems === 0) {
        btn.classList.add("hidden");
    } else {
        btn.classList.remove("hidden");
        document.getElementById("cartCount").textContent = totalItems;
        document.getElementById("cartTotal").textContent = `$${totalDinero}`;
    }
}

window.abrirCarrito = () => {
    const list = document.getElementById("cartItemsList");
    list.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        total += item.subtotal;
        const div = document.createElement("div");
        div.className = "cart-item-row";
        div.innerHTML = `
            <div class="cart-item-info">
                <strong>${item.cantidad}x ${item.nombre}</strong>
                ${item.ingredientes.length ? `<div class="cart-ing">• ${item.ingredientes.join(", ")}</div>` : ""}
                ${item.nota ? `<div class="cart-note">"${item.nota}"</div>` : ""}
            </div>
            <div class="cart-item-right">
                <span>$${item.subtotal}</span>
                <button type="button" class="btn-del-item" onclick="eliminarDelCarrito(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        list.appendChild(div);
    });

    document.getElementById("finalTotal").textContent = `$${total}`;
    verificarEstadoMesaSeleccionada();
    document.getElementById("cartModal").classList.remove("hidden");
};

window.eliminarDelCarrito = (idx) => {
    carrito.splice(idx, 1);
    guardarCarritoLocal();
    actualizarBarraCarrito();
    if (carrito.length === 0) cerrarModal("cartModal");
    else abrirCarrito();
};

window.cerrarModal = (id) => document.getElementById(id).classList.add("hidden");


// ==========================================
// GEOCERCA: VALIDAR QUE EL CLIENTE ESTÉ EN LA CAFETERÍA
// ==========================================
const CAFE_LAT = 18.74051; 
const CAFE_LNG = -99.42792; // Con signo negativo porque es longitud Oeste (México)
const RADIO_MAXIMO_METROS = 50; // Margen seguro para interiores

function calcularDistanciaMetros(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // Radio de la Tierra en metros
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function verificarUbicacionEnLocal() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject("Tu navegador no soporta ubicación. Pide apoyo en barra.");
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const distancia = calcularDistanciaMetros(
                    pos.coords.latitude,
                    pos.coords.longitude,
                    CAFE_LAT,
                    CAFE_LNG
                );
                if (distancia <= RADIO_MAXIMO_METROS) {
                    resolve(true);
                } else {
                    reject(`Estás a ${Math.round(distancia)} metros del local. Para pedir desde mesa debes estar dentro de Ocre Café.`);
                }
            },
            (err) => {
                if (err.code === 1) {
                    reject("Permiso denegado: en iPhone ve a Ajustes > Privacidad y seguridad > Localización > Sitios web de Safari y elige 'Al usar la app'.");
                } else {
                    reject("No se pudo obtener tu señal GPS dentro del local. Acércate un poco a la entrada o conecta el Wi-Fi e intenta de nuevo.");
                }
            },
            { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }
        );
    });
}


// ==========================================
// ENVIAR PEDIDO A FIREBASE
// ==========================================
window.enviarPedidoFirebase = async () => {
    if (carrito.length === 0) return;

    const cliente = document.getElementById("clienteNombre").value.trim();
    const telefono = document.getElementById("clienteTelefono").value.trim();

    if (!cliente) {
        alert("Por favor escribe tu nombre para identificar tu pedido.");
        return;
    }

    if (modoPedido === "casa" && telefono.length < 10) {
        alert("Por favor escribe tu número de teléfono a 10 dígitos para llamarte cuando esté listo.");
        return;
    }

    const total = carrito.reduce((acc, el) => acc + el.subtotal, 0);
    const btn = document.getElementById("btnEnviarOrden");

    if (modoPedido === "mesa") {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-location-dot fa-bounce"></i> Verificando mesa...`;
        try {
            await verificarUbicacionEnLocal();
        } catch (mensajeUbicacion) {
            alert(mensajeUbicacion);
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-bell-concierge"></i> Mandar Pedido a Barra`;
            return;
        }
    }

    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Enviando...`;

    const hoy = new Date();
    const fechaISO = hoy.getFullYear() + "-" + String(hoy.getMonth() + 1).padStart(2, "0") + "-" + String(hoy.getDate()).padStart(2, "0");

    try {
        await addDoc(collection(db, "pedidos"), {
            tipo: modoPedido,
            mesa: modoPedido === "mesa" ? mesaUrl : "Para Recoger",
            cliente: cliente,
            telefono: modoPedido === "casa" ? telefono : "",
            items: carrito,
            total: total,
            estado: "pendiente",
            archivado: false,
            fechaISO: fechaISO,
            timestamp: Date.now(),
            horaTexto: hoy.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
        });

        const msg = modoPedido === "casa"
            ? `Tu pedido para recoger está en preparación. Tiempo estimado: 15 minutos. Te llamaremos al ${telefono} en cuanto quede listo.`
            : `Tu orden de la Mesa ${mesaUrl} ya llegó a la barra. En un momento te la llevamos.`;

        carrito = [];
        guardarCarritoLocal();
        actualizarBarraCarrito();
        cerrarModal("cartModal");
        document.getElementById("successMsgText").textContent = msg;
        document.getElementById("successModal").classList.remove("hidden");
    } catch (error) {
        console.error(error);
        alert("Hubo un error de conexión al enviar el pedido. Intenta de nuevo.");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-bell-concierge"></i> Mandar Pedido a Barra`;
    }
};

seleccionarModo(modoPedido);
actualizarBarraCarrito();
renderMenu();