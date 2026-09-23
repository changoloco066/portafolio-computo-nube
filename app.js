    /* =====================================================================
       1) SECCIONES FIJAS DEL PORTAFOLIO (introducción, objetivos, cierre).
          Edita el texto "body" directamente.
       ===================================================================== */
    const STATIC_SECTIONS = {
      introduccion: {
        label: "Introducción",
        body: `Este portafolio documenta las evidencias de aprendizaje del curso de
        Cómputo en la Nube. Se incluyen las prácticas realizadas en cada unidad:
        la exploración de distintas plataformas cloud (AWS, Microsoft Azure, entre
        otras), los documentos de referencia revisados en clase y los videos
        demostrativos de cada actividad.`
      },
      objetivos: {
        label: "Objetivos",
        body: `Objetivo general: comprender los fundamentos del cómputo en la nube
        y aplicar los conceptos revisados mediante la exploración práctica de
        distintas plataformas de hosting.<br><br>
        Objetivos específicos: identificar los servicios básicos de cada
        plataforma, desplegar una aplicación web en un servidor rentado de forma
        gratuita, y documentar el proceso mediante evidencia en video.`
      },
      reflexionFinal: {
        label: "Reflexión final",
        body: `[Escribe aquí tu resumen general del curso: qué aprendiste, tus
        fortalezas y áreas de oportunidad, y cómo piensas aplicar esto en el futuro.]`
      },
      conclusion: {
        label: "Conclusión",
        body: `[Escribe aquí una breve conclusión sobre la importancia de este
        portafolio en tu proceso de aprendizaje.]`
      }
    };

    /* =====================================================================
       2) UNIDADES — una entrada por unidad (evidencia de aprendizaje).
          - pdfs: arreglo de {name, path}. Coloca los PDFs en la carpeta /pdfs
            y aquí solo referencia el nombre de archivo.
          - videoUrl: "" mientras no lo tengas. Acepta link de YouTube embed
            (https://www.youtube.com/embed/XXXX) o un .mp4 en /videos.
       ===================================================================== */
    const UNITS = [
      {
        label: "Unidad 1",
        title: "Fundamentos del cómputo en la nube",
        date: "",
        description: "[Descripción de la actividad/práctica de esta unidad]",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve sobre esta unidad]",
        pdfs: [
          { name: "Actividad-1.2-EJSF.pdf", path: "src/pdf/Unidad1/Actividad-1.2-EJSF.pdf" },
          { name: "Actividad-1.3-EJSF.pdf", path: "src/pdf/Unidad1/Actividad-1.3-EJSF.pdf" },
          { name: "Actividad 1.4 Tipos de Servcicio.pdf", path: "src/pdf/Unidad1/Actividad%201.4%20Tipos%20de%20Servcicio.pdf" },
          { name: "1.5  EJSF.pdf", path: "src/pdf/Unidad1/1.5%20%20EJSF.pdf" },
          { name: "1.6 Mapa mental EJSF.pdf", path: "src/pdf/Unidad1/1.6%20Mapa%20mental%20EJSF.pdf" }
        ],
        videoUrl: ""
      },
      {
        label: "Unidad 2",
        title: "Exploración de AWS",
        date: "",
        description: "Video de 3 minutos recorriendo la plataforma, renta del servidor Ubuntu 24 LTS gratuito y despliegue de la aplicación web de prueba.",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [
          { name: "2.1 Explorar servicios aws.pdf", path: "src/pdf/Unidad2/2.1%20Explorar%20servicios%20aws.pdf" },
          { name: "2.2 Explorar Goolge Cloud.pdf", path: "src/pdf/Unidad2/2.2%20Explorar%20Goolge%20Cloud.pdf" },
          { name: "2.3 Explorar plataforma MS Azure.pdf", path: "src/pdf/Unidad2/2.3%20Explorar%20plataforma%20MS%20Azure.pdf" },
          { name: "AWS-EJSF.pdf", path: "src/pdf/Unidad2/AWS-EJSF.pdf" },
          { name: "Microsoft Azure.pdf", path: "src/pdf/Unidad2/Microsoft%20Azure.pdf" }
        ],
        videoUrl: ""
      },
      {
        label: "Unidad 3",
        title: "---",
        date: "",
        description: "Video de 3 minutos recorriendo la plataforma, renta del servidor Ubuntu 24 LTS gratuito y despliegue de la aplicación web de prueba.",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [],
        videoUrl: ""
      },
      {
        label: "Unidad 4",
        title: "---",
        date: "",
        description: "[Descripción de la actividad]",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [],
        videoUrl: ""
      },
      {
        label: "Unidad 5",
        title: "---",
        date: "",
        description: "[Descripción de la actividad]",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [],
        videoUrl: ""
      }
    ];

    /* ===================================================================== */

    const NAV = [
      { id: "introduccion", group: "General", type: "static", data: STATIC_SECTIONS.introduccion },
      { id: "objetivos", group: "General", type: "static", data: STATIC_SECTIONS.objetivos },
      ...UNITS.map((u, i) => ({ id: "unidad-" + i, group: "Unidades / Evidencias", type: "unit", data: u })),
      { id: "reflexionFinal", group: "Cierre", type: "static", data: STATIC_SECTIONS.reflexionFinal },
      { id: "conclusion", group: "Cierre", type: "static", data: STATIC_SECTIONS.conclusion }
    ];

    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    function renderMenu(activeId) {
      sidebar.innerHTML = "";
      let lastGroup = null;
      NAV.forEach(item => {
        if (item.group !== lastGroup) {
          const label = document.createElement('div');
          label.className = 'sidebar-group-label';
          label.textContent = item.group;
          sidebar.appendChild(label);
          lastGroup = item.group;
        }
        const btn = document.createElement('button');
        btn.className = 'menu-item' + (item.id === activeId ? ' active' : '');
        btn.textContent = item.type === 'unit' ? `${item.data.label} — ${item.data.title}` : item.data.label;
        btn.onclick = () => showSection(item.id);
        sidebar.appendChild(btn);
      });
    }

    function videoMarkup(url) {
      if (!url) {
        return `<div class="video-frame"><div class="video-placeholder"><span class="dot"></span><br>Video pendiente</div></div>`;
      }
      if (url.includes('youtube.com/embed')) {
        return `<div class="video-frame"><iframe src="${url}" allowfullscreen></iframe></div>`;
      }
      return `<div class="video-frame"><video src="${url}" controls></video></div>`;
    }

    function pdfMarkup(pdfs) {
      if (!pdfs || pdfs.length === 0) {
        return `<div class="pdf-missing">Sin PDF anexo todavía — agrega uno en el arreglo UNITS.</div>`;
      }
      return pdfs.map(pdf => `
        <div class="pdf-block">
          <iframe class="pdf-frame" src="${pdf.path}"></iframe>
          <div class="pdf-fallback">¿No se ve? <a href="${pdf.path}" target="_blank">Abrir ${pdf.name} en pestaña nueva</a></div>
        </div>
      `).join("");
    }

    function showSection(id) {
      const item = NAV.find(n => n.id === id);
      if (item.type === 'static') {
        content.innerHTML = `<h2>${item.data.label}</h2><p>${item.data.body}</p>`;
      } else {
        const u = item.data;
        content.innerHTML = `
          <div class="content-meta"><span>${u.label}</span>${u.date ? `<span>·</span><span>${u.date}</span>` : ""}</div>
          <h2>${u.title}</h2>
          <p>${u.description}</p>
          <h3>Resultados</h3>
          <p>${u.resultados}</p>
          <h3>Reflexión personal</h3>
          <p>${u.reflexion}</p>
          <h3>Video</h3>
          ${videoMarkup(u.videoUrl)}
          <h3>Documentos / Anexos</h3>
          ${pdfMarkup(u.pdfs)}
        `;
      }
      renderMenu(id);
      window.scrollTo(0, 0);
    }

    showSection(NAV[0].id);
