document.getElementById("fillBtn").addEventListener("click", async () => {
  const rating = document.getElementById("rating").value;
  const btn = document.getElementById("fillBtn");
  const status = document.getElementById("status");

  btn.disabled = true;
  btn.textContent = "Procesando...";

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    // Verificar que estamos en la página correcta
    if (!tab.url.includes("evaluacion_profesor.aspx")) {
      throw new Error("Por favor, abre primero el formulario de evaluación");
    }

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fillForm,
      args: [rating],
    });

    status.textContent = "Formulario completado exitosamente";
    status.className = "status success show";
    btn.textContent = "✓ Completado";

    setTimeout(() => {
      status.className = "status";
      btn.disabled = false;
      btn.textContent = "Llenar Formulario";
    }, 3000);
  } catch (error) {
    status.textContent = "Error: " + error.message;
    status.className = "status error show";
    btn.disabled = false;
    btn.textContent = "Llenar Formulario";

    setTimeout(() => {
      status.className = "status";
    }, 5000);
  }
});

function fillForm(rating) {
  // Mapeo de calificaciones según las reglas
  const ratingMap = {
    excelente: "3", // SIEMPRE
    bueno: "3", // SIEMPRE
    regular: "2", // A VECES
    malo: "2", // A VECES
    pesimo: "1", // NUNCA
  };

  const selectedValue = ratingMap[rating];

  // Llenar preguntas 1-2
  const e1_selects = document.querySelectorAll(
    "#ctl00_mainCopy_DG_PregsV2_E1 select",
  );
  e1_selects.forEach((select) => {
    select.value = selectedValue;
  });

  // Llenar preguntas 3-5
  const e2_selects = document.querySelectorAll(
    "#ctl00_mainCopy_DG_PregsV2_E2 select",
  );
  e2_selects.forEach((select) => {
    select.value = selectedValue;
  });

  // Pregunta 6 - Herramientas tecnológicas
  const checkboxesP1 = document.querySelectorAll(
    '#ctl00_mainCopy_DG_PregsV2_E2_P1_CheckList input[type="checkbox"]',
  );
  if (rating === "excelente" || rating === "bueno") {
    // Marcar las primeras 5 opciones
    for (let i = 0; i < Math.min(5, checkboxesP1.length); i++) {
      checkboxesP1[i].checked = true;
    }
  } else if (rating === "regular") {
    // Marcar 2-3 opciones
    for (let i = 0; i < Math.min(3, checkboxesP1.length); i++) {
      checkboxesP1[i].checked = true;
    }
  }

  // Pregunta 7 - Actividades promovidas
  const checkboxesP2 = document.querySelectorAll(
    '#ctl00_mainCopy_DG_PregsV2_E2_P2_CheckList input[type="checkbox"]',
  );
  if (rating === "excelente" || rating === "bueno") {
    for (let i = 0; i < Math.min(6, checkboxesP2.length); i++) {
      checkboxesP2[i].checked = true;
    }
  } else if (rating === "regular") {
    for (let i = 0; i < Math.min(3, checkboxesP2.length); i++) {
      checkboxesP2[i].checked = true;
    }
  }

  // Preguntas 8-10
  const e3_selects = document.querySelectorAll(
    "#ctl00_mainCopy_DG_PregsV2_E3 select",
  );
  e3_selects.forEach((select, index) => {
    if (index === 1) {
      // Pregunta 9 - SIEMPRE "NUNCA"
      select.value = "1";
    } else {
      select.value = selectedValue;
    }
  });

  // Pregunta 11 - Formas de evaluación
  const checkboxesP3 = document.querySelectorAll(
    '#ctl00_mainCopy_DG_PregsV2_E2_P3_CheckList input[type="checkbox"]',
  );
  if (rating === "excelente" || rating === "bueno") {
    for (let i = 0; i < Math.min(4, checkboxesP3.length); i++) {
      checkboxesP3[i].checked = true;
    }
  } else if (rating === "regular") {
    for (let i = 0; i < Math.min(2, checkboxesP3.length); i++) {
      checkboxesP3[i].checked = true;
    }
  }

  // Preguntas 12-13
  const e3_1_selects = document.querySelectorAll(
    "#ctl00_mainCopy_DG_PregsV2_E3_1 select",
  );
  e3_1_selects.forEach((select) => {
    select.value = selectedValue;
  });

  // Preguntas 14-16
  const e4_selects = document.querySelectorAll(
    "#ctl00_mainCopy_DG_PregsV2_E4 select",
  );
  e4_selects.forEach((select) => {
    select.value = selectedValue;
  });

  // Pregunta 17 - Valores aplicados
  const checkboxesE4 = document.querySelectorAll(
    '#ctl00_mainCopy_DG_PregsV2_E4_CheckList input[type="checkbox"]',
  );
  if (rating === "excelente" || rating === "bueno") {
    for (let i = 0; i < Math.min(5, checkboxesE4.length); i++) {
      checkboxesE4[i].checked = true;
    }
  } else if (rating === "regular") {
    for (let i = 0; i < Math.min(3, checkboxesE4.length); i++) {
      checkboxesE4[i].checked = true;
    }
  }

  // Pregunta 18 - Características del docente
  const checkboxesE5 = document.querySelectorAll(
    '#ctl00_mainCopy_DG_PregsV2_E5_CheckList input[type="checkbox"]',
  );
  if (rating === "excelente" || rating === "bueno") {
    for (let i = 0; i < Math.min(6, checkboxesE5.length); i++) {
      checkboxesE5[i].checked = true;
    }
  } else if (rating === "regular") {
    for (let i = 0; i < Math.min(3, checkboxesE5.length); i++) {
      checkboxesE5[i].checked = true;
    }
  }

  // Scroll al botón de envío
  const submitBtn = document.getElementById("ctl00_mainCopy_Aceptar");
  if (submitBtn) {
    submitBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return { success: true, message: "Formulario completado" };
}
