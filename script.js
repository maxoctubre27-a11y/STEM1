function revisar() {
  const ejercicio = document.getElementById("ejercicio").value;
  const correcta = document.getElementById("respuesta-correcta").value.trim();
  const alumno = document.getElementById("respuesta-alumno").value.trim();

  document.getElementById("mostrar-ejercicio").innerText = ejercicio;

  if (alumno === "") {
    document.getElementById("resultado").innerText =
      "Escribe una respuesta para poder revisarla 🙂";
    return;
  }

  if (alumno === correcta) {
    document.getElementById("resultado").innerText =
      "✅ ¡Muy bien! Tu respuesta es correcta.";
  } else {
    document.getElementById("resultado").innerText =
      "❌ No es correcta. Revisa bien el ejercicio y vuelve a intentarlo.";
  }
}

function generarEjercicio() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;

  document.getElementById("ejercicio").value = `${a} + ${b}`;
  document.getElementById("respuesta-correcta").value = a + b;
  document.getElementById("mostrar-ejercicio").innerText = `${a} + ${b}`;
  document.getElementById("respuesta-alumno").value = "";
  document.getElementById("resultado").innerText =
    "Nuevo ejercicio generado. ¡Inténtalo!";
}
