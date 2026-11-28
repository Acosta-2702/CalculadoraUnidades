var DATOS = {

  "Longitud": {
    base: "metro",
    u: [
      ["Metro (m)", 1],
      ["Centímetro (cm)", 0.01],
      ["Milímetro (mm)", 0.001],
      ["Kilómetro (km)", 1000],
      ["Pulgada (in)", 0.0254],
      ["Pie (ft)", 0.3048],
      ["Yarda (yd)", 0.9144],
      ["Milla (mi)", 1609.344]
    ]
  },

  "Área": {
    base: "m²",
    u: [
      ["Metro cuadrado (m²)", 1],
      ["Centímetro cuadrado (cm²)", 1e-4],
      ["Milímetro cuadrado (mm²)", 1e-6],
      ["Kilómetro cuadrado (km²)", 1e6],
      ["Pulgada cuadrada (in²)", 0.00064516],
      ["Pie cuadrado (ft²)", 0.09290304]
    ]
  },

  "Volumen": {
    base: "m³",
    u: [
      ["Metro cúbico (m³)", 1],
      ["Centímetro cúbico (cm³)", 1e-6],
      ["Milímetro cúbico (mm³)", 1e-9],
      ["Pie cúbico (ft³)", 0.028316846592],
      ["Pulgada cúbica (in³)", 1.6387064e-5]
    ]
  },

  "Masa": {
    base: "kg",
    u: [
      ["Tonelada (t)", 1000],
      ["Kilogramo (kg)", 1],
      ["Gramo (g)", 0.001],
      ["Libra (lb)", 0.45359237]
    ]
  },

  "Velocidad": {
    base: "m/s",
    u: [
      ["Kilómetro por hora (km/h)", 1 / 3.6],
      ["Kilómetro por segundo (km/s)", 1000],
      ["Metro por hora (m/h)", 1 / 3600],
      ["Metro por segundo (m/s)", 1],
      ["Milla por hora (mi/h)", 0.44704]
    ]
  }

};

var ICONOS = {
  "Longitud": "📏",
  "Área": "🟦",
  "Volumen": "🧊",
  "Masa": "⚖️",
  "Velocidad": "🚀"
};

var cat = "Longitud";
var giros = 0;

var $ = function (id) {
  return document.getElementById(id);
};


function fmt(x) {
  if (x === 0) {
    return "0";
  }

  var a = Math.abs(x);

  if (a >= 1e12 || a < 1e-6) {
    return x.toExponential(6).replace(".", ",");
  }

  return x.toLocaleString("es-CO", { maximumFractionDigits: 8 });
}


function corto(nombre) {
  var m = nombre.match(/\(([^)]+)\)$/);

  if (m) {
    return m[1];
  }

  return nombre;
}


function llenarUnidades() {
  var u = DATOS[cat].u;
  var html = "";

  u.forEach(function (x, i) {
    html += '<option value="' + i + '">' + x[0] + '</option>';
  });

  $("origen").innerHTML = html;
  $("destino").innerHTML = html;

  if (u.length > 1) {
    $("destino").value = "1";
  } else {
    $("destino").value = "0";
  }
}

function calcular() {
  var u = DATOS[cat].u;
  var o = u[$("origen").value];
  var d = u[$("destino").value];

  var txt = $("valor").value.trim().replace(/\s/g, "").replace(",", ".");
  var v = Number(txt);

  if (txt === "" || isNaN(v)) {
    if (txt === "") {
      $("err").textContent = "";
    } else {
      $("err").textContent = "Escriba un número, por ejemplo 12,5.";
    }

    $("res").textContent = "";
    $("eq").textContent = "";
    return;
  }

  $("err").textContent = "";

  var r = v * o[1] / d[1];

  $("res").textContent = "✅ " + fmt(v) + " " + corto(o[0]) + " = " + fmt(r) + " " + corto(d[0]);

  var el = $("res");
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");

  $("eq").textContent = "Factor: 1 " + corto(o[0]) + " = " + fmt(o[1] / d[1]) + " " + corto(d[0]);
}

function pintarCategorias() {
  var c = $("cats");
  c.innerHTML = "";

  Object.keys(DATOS).forEach(function (k) {
    var b = document.createElement("button");

    b.type = "button";
    b.textContent = ICONOS[k] + " " + k;

    if (k === cat) {
      b.setAttribute("aria-pressed", "true");
    } else {
      b.setAttribute("aria-pressed", "false");
    }

    b.onclick = function () {
      cat = k;
      pintarCategorias();
      llenarUnidades();
      calcular();
    };

    c.appendChild(b);
  });
}

$("valor").addEventListener("input", calcular);
$("origen").addEventListener("change", calcular);
$("destino").addEventListener("change", calcular);

$("swap").addEventListener("click", function () {
  var t = $("origen").value;
  $("origen").value = $("destino").value;
  $("destino").value = t;
  calcular();

  giros += 180;
  $("swap").style.transform = "rotate(" + giros + "deg)";
});

pintarCategorias();
llenarUnidades();
calcular();