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
        body: `El curso me llevó de los conceptos generales (modelos de servicio y
        despliegue) a la práctica en AWS, Google Cloud y Azure, y después a la
        seguridad. Lo más valioso fue comprobar que los mismos conceptos
        aparecen en todas las plataformas y que los errores más comunes son de
        configuración: puertos, permisos, consultas SQL y cifrado. Mis
        fortalezas son la documentación paso a paso y la comprobación de
        resultados; mis áreas de oportunidad son profundizar en automatización,
        monitoreo y control de costos, y aplicar revisiones de seguridad desde
        el diseño.`
      },
      conclusion: {
        label: "Conclusión",
        body: `Este portafolio reúne las evidencias de un aprendizaje progresivo:
        primero entendí qué es la nube y cómo se clasifica; luego comparé
        plataformas reales y desplegué servicios; finalmente aprendí a
        protegerlos. La conclusión principal es que la nube no elimina la
        responsabilidad del usuario: la desplaza hacia la configuración, el
        control de accesos y la vigilancia continua, por lo que documentar,
        verificar y aplicar buenas prácticas resulta tan importante como saber
        usar las herramientas.`
      }
    };

    /* =====================================================================
       2) UNIDADES — una entrada por unidad (evidencia de aprendizaje).
          - pdfs: arreglo de {name, path}. Coloca los PDFs en la carpeta /pdfs
            y aquí solo referencia el nombre de archivo.
          - videoUrl: "" mientras no lo tengas. Acepta link de YouTube embed
            (https://www.youtube.com/embed/XXXX) o un .mp4 en src/mp4
            (codifica los espacios como %20).
          - showVideo: true solo en las unidades que llevan video.
       ===================================================================== */
    const UNITS = [
      {
        label: "Unidad 1",
        title: "Fundamentos del cómputo en la nube",
        date: "",
        description: "Análisis de los modelos de servicio y de despliegue del cómputo en la nube mediante un mapa mental, el estudio de empresas reales y la actividad \"Elige la nube adecuada\".",
        resultados: "Se identificaron los modelos de servicio (IaaS, PaaS y SaaS) y los modelos de despliegue (pública, privada, comunitaria e híbrida) del cómputo en la nube. Se analizaron casos reales como Netflix y Sony (nube pública), Bloomberg y GE Healthcare (privada), Bank of America y BMW (comunitaria) y Crediclub y Walmart (híbrida), y se resolvieron escenarios para elegir el modelo de servicio adecuado, reconociendo ventajas, desventajas y riesgos como el vendor lock-in, la seguridad y el cumplimiento normativo.",
        reflexion: "Comprendí que no existe un modelo único: la elección depende del tipo de datos, las exigencias regulatorias y la demanda. Los casos reales me ayudaron a ver por qué una empresa puede preferir una nube privada por seguridad y otra una pública por escalabilidad, y a ubicar las responsabilidades del proveedor y del cliente en cada modelo de servicio.",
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
        resultados: "Se exploraron las consolas de AWS, Google Cloud y Microsoft Azure identificando sus servicios de cómputo, almacenamiento, redes, bases de datos, seguridad y monitoreo, así como sus regiones, zonas de disponibilidad y modelos de costos. Se rentó un servidor Ubuntu en AWS y en Azure, y se trabajó con GitHub (repositorios públicos y privados, pull requests, issues y CI/CD) y con el gestor de bases de datos de Azure.",
        reflexion: "Las tres plataformas ofrecen servicios equivalentes con nombres y enfoques distintos: AWS es la más amplia, Azure se integra con el ecosistema Microsoft y Google Cloud destaca en datos e inteligencia artificial. Aprendí a comparar precios, ubicar los servicios por categorías y entender que la responsabilidad de la seguridad y los costos también recae en quien configura los recursos.",
        showVideo: true,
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
        resultados: "Se estudiaron los conceptos de virtualización y dockerización, y se construyó una imagen Docker con Nginx y una página web propia. La imagen se exportó como archivo TAR y se cargó en una máquina virtual Ubuntu Server, donde el contenedor sirvió la página en el puerto 8080; se comprobó que el ID y la plataforma de la imagen coincidían con los del origen y que, al detener el contenedor de Windows, el de Ubuntu seguía respondiendo. También se revisó una herramienta de Azure para la gestión de bases de datos.",
        reflexion: "La práctica me mostró que lo que se traslada entre equipos es la imagen, no un contenedor encendido, y que cada motor Docker administra sus propios contenedores de forma independiente. Aprendí a resolver problemas reales de puertos y redes con el reenvío en VirtualBox, y a verificar la reproducibilidad comparando el ID y la arquitectura de la imagen.",
        showVideo: true,
        pdfs: [
          { name: "AzureMaps.pdf", path: "src/pdf/Unidad3/AzureMaps.pdf" },
          { name: "Práctica Windows a Ubuntu Server con Dockers.pdf", path: "src/pdf/Unidad3/Pr%C3%A1ctica%20Windows%20a%20Ubuntu%20Server%20con%20Dockers.pdf" },
          { name: "Doquerizacion.pdf", path: "src/pdf/Unidad3/Doquerizacion.pdf" }
        ],
        videoUrl: "src/mp4/2026-10-03%2018-14-31.mp4"
      },
      {
        label: "Unidad 4",
        title: "Seguridad",
        date: "",
        description: "Prácticas de seguridad en la nube y en servidores web: endurecimiento de Apache, escalada de privilegios, inyección SQL, análisis de tráfico con Wireshark y protección de archivos en la nube.",
        resultados: "Se aplicaron medidas de hardening en un servidor Apache (ocultar la versión, deshabilitar módulos y TRACE, habilitar HTTPS con certificado autofirmado, limitar los puertos 80 y 443 con UFW y revisar logs), se explotó y mitigó una escalada de privilegios por una regla insegura en /etc/sudoers, y se demostró una inyección SQL en un login PHP/MariaDB que se corrigió con consultas preparadas. También se analizó tráfico con Wireshark (HTTP en claro, DNS y HTTPS cifrado) y se evaluó la seguridad de archivos en Google Drive aplicando permisos de lector y editor, respaldos y el modelo de responsabilidad compartida.",
        reflexion: "Las prácticas confirmaron que la mayoría de los incidentes vienen de configuraciones y decisiones humanas: un permiso de más, una regla NOPASSWD, una consulta concatenada o un servicio HTTP sin cifrar. Aprendí que el principio de mínimo privilegio, la validación de entradas y el cifrado reducen el riesgo, y que en la nube la seguridad es una responsabilidad compartida entre el proveedor y el usuario.",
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
        title: "Diseño y Desarrollo de una aplicación informática en la nube",
        date: "",
        description: "Actividad final: diseño y desarrollo de una aplicación informática en la nube.",
        resultados: "[Pendiente: qué se logró o aprendió]",
        reflexion: "[Pendiente: reflexión personal breve sobre esta unidad]",
        pdfs: [
          { name: "5.1 Despliegue de aplicación CRUD en la nube.pdf", path: "src/pdf/Unidad5/5.1%20Despliegue%20de%20aplicaci%C3%B3n%20CRUD%20en%20la%20nube.pdf" }
        ],
        videoUrl: ""
      },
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
          ${u.showVideo ? `<h3>Video</h3>
          ${videoMarkup(u.videoUrl)}` : ""}
          <h3>Documentos / Anexos</h3>
          ${pdfMarkup(u.pdfs)}
        `;
      }
      renderMenu(id);
      window.scrollTo(0, 0);
    }

    showSection(NAV[0].id);
