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
        title: "Consideraciones para el desarrollo",
        date: "",
        description: "Prácticas sobre las consideraciones para el desarrollo en la nube: uso de contenedores con Docker, migración de Windows a Ubuntu Server y exploración de Azure Maps.",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [
          { name: "AzureMaps.pdf", path: "src/pdf/Unidad3/AzureMaps.pdf" },
          { name: "Práctica Windows a Ubuntu Server con Dockers.pdf", path: "src/pdf/Unidad3/Pr%C3%A1ctica%20Windows%20a%20Ubuntu%20Server%20con%20Dockers.pdf" },
          { name: "Doquerizacion.pdf", path: "src/pdf/Unidad3/Doquerizacion.pdf" }
        ],
        videoUrl: ""
      },
      {
        label: "Unidad 4",
        title: "Seguridad",
        date: "",
        description: "Prácticas de seguridad en la nube y en servidores web: endurecimiento de Apache, escalada de privilegios, inyección SQL, análisis de tráfico con Wireshark y protección de archivos en la nube.",
        resultados: "[Qué se logró o aprendió]",
        reflexion: "[Reflexión personal breve]",
        pdfs: [
          { name: "Seguridad en servidor web Apache 2.pdf", path: "src/pdf/Unidad4/Seguridad_en_servidor_web_Apache_2.pdf" },
          { name: "Práctica seguridad: escalada de privilegios.pdf", path: "src/pdf/Unidad4/Pr%C3%A1ctica_seguridad_escalada_de_privilegios.pdf" },
          { name: "Práctica ¿Quién protege mis archivos en la nube?.pdf", path: "src/pdf/Unidad4/Pr%C3%A1ctica%20%C2%BFQui%C3%A9n%20protege%20mis%20archivos%20en%20la%20nube.pdf" },
          { name: "4.2 Demostrar la Inyección SQL.pdf", path: "src/pdf/Unidad4/4_2_Demostrar_la_Inyeccion_SQL.pdf" },
          { name: "4.4 Encontrar la contraseña overthewire.pdf", path: "src/pdf/Unidad4/4.4_Encontrar_la_contrase%C3%B1a_overthewire.pdf" },
          { name: "4.10 Análisis de tráfico de red con Wireshark.pdf", path: "src/pdf/Unidad4/4.10_Analisis_de_trafico_de_red_con_Wireshark.pdf" }
        ],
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
