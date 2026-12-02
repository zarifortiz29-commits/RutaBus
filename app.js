document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_REPORTS_KEY = 'rutabus_fesc_reportes_v1';
    const STORAGE_NOTIFS_KEY = 'rutabus_fesc_notifs_v1';

    const RUTAS_FESC = [
        {
            id: 'intercampus',
            nombre: 'Intercampus (Ambos Campus)',
            tarifaBase: '$3.00',
            tarifaNocturna: '$8.00',
            horaCambioTarifa: '18:30',
            resumenTarifas: '$3.00 tarifa plana · Después de las 18:30 hrs: $8.00',
            nota: 'La unidad deberá estar en el toril 15 minutos previos a su salida. Presentar credencial UNAM.',
            paradasHaciaC4: [
                { lugar: 'Campo Uno · Andén 4', detalle: 'Punto de salida hacia Campo Cuatro' },
                { lugar: 'Esquina Av. Torre Izcalli y Av. José María Morelos', detalle: 'Parada intermedia C1 → C4' },
                { lugar: 'Oxxo en el crucero de Paloma', detalle: 'Parada intermedia C1 → C4' },
                { lugar: 'Puente de la Unidad Militar', detalle: 'Parada intermedia C1 → C4' },
                { lugar: 'Walmart de la Autopista', detalle: 'Parada intermedia C1 → C4' },
                { lugar: 'Módulo de vigilancia entrando a Xhala', detalle: 'Acceso / parada hacia Campo Cuatro' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Andén 2', detalle: 'Punto de salida hacia Campo Uno' },
                { lugar: 'Gasolinera bajando el retorno del puente', detalle: 'Parada intermedia C4 → C1' },
                { lugar: 'Plaza San Marcos', detalle: 'Parada intermedia C4 → C1' },
                { lugar: 'Puente de la Unidad Militar', detalle: 'Parada intermedia C4 → C1' },
                { lugar: 'Semáforo del crucero de Palomas', detalle: 'Parada intermedia C4 → C1' },
                { lugar: 'Club Sportway y Av. José María', detalle: 'Puestos antes de subir a Campo 1' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De Campo Uno a Campo Cuatro, Andén 4',
                    ida: ['6:20', '7:00', '7:30', '8:30', '9:00', '10:00', '10:30', '11:30', '12:00', '13:00', '13:30', '14:30', '15:00', '16:00', '16:30', '17:30', '18:00', '19:00', '19:30', '20:30', '21:00'],
                    vueltaTitulo: 'De Campo Cuatro a Campo Uno, Andén 2',
                    vuelta: ['6:20', '7:45', '8:15', '9:15', '9:45', '10:45', '11:15', '12:15', '12:45', '13:45', '15:15', '15:45', '16:45', '17:15', '18:15', '18:45', '19:45', '20:30', '21:30']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · Campo Uno a Campo Cuatro',
                    ida: ['6:30', '7:00', '8:00', '12:00', '13:00', '15:00'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a Campo Uno',
                    vuelta: ['6:30', '7:00', '8:00', '12:00', '13:00', '15:00']
                }
            }
        },
        {
            id: 'suburbano',
            nombre: 'Suburbano Cuautitlán',
            tarifaBase: '$3.00',
            tarifaNocturna: '$6.00',
            horaCambioTarifa: '18:30',
            resumenTarifas: '$3.00 tarifa plana · Después de las 18:30 hrs: $6.00',
            nota: 'La unidad asignada deberá estar en el toril 15 minutos previos a su salida. Presentar credencial UNAM.',
            paradasHaciaC4: [
                { lugar: 'Suburbano Cuautitlán · Dársena 13', detalle: 'Salida hacia Campo Cuatro' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Andén 1', detalle: 'Salida hacia Suburbano Cuautitlán' },
                { lugar: 'Suburbano Cuautitlán', detalle: 'Destino' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'Del Suburbano Cuautitlán a Campo Cuatro, Dársena 13',
                    ida: ['6:00', '6:20', '6:40', '7:00', '7:10', '7:20', '7:30', '7:40', '7:50', '8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
                    vueltaTitulo: 'De Campo Cuatro a Suburbano Cuautitlán, Andén 1',
                    vuelta: ['10:50', '11:30', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:15', '21:30', '21:45', '22:00']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · Suburbano Cuautitlán a Campo Cuatro',
                    ida: ['6:30', '7:00', '8:00'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a Suburbano Cuautitlán',
                    vuelta: ['12:30', '13:30', '14:30']
                }
            }
        },
        {
            id: 'cuatro-caminos',
            nombre: 'Cuatro Caminos',
            tarifaBase: '$15.50',
            tarifaNocturna: null,
            horaCambioTarifa: null,
            resumenTarifas: '$15.50 tarifa plana',
            nota: 'Ascensos: CETRAM Cuatro Caminos, 1° de Mayo y Cementos. Descensos: donde el alumnado lo requiera avisando al subir.',
            paradasHaciaC4: [
                { lugar: 'CETRAM Cuatro Caminos · Junto al Andén 1', detalle: 'Atrás de tienda "K" lado norte' },
                { lugar: '1° de Mayo y Cementos', detalle: 'Ascensos autorizados' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Andén 3', detalle: 'Salida hacia CETRAM Cuatro Caminos' },
                { lugar: 'Trayecto de regreso', detalle: 'Descensos donde el alumnado lo requiera avisando al subir' },
                { lugar: 'CETRAM Cuatro Caminos', detalle: 'Destino final' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De CETRAM Cuatro Caminos a Campo Cuatro (Andén 1)',
                    ida: ['6:00', '6:10', '6:20', '6:30', '6:45', '7:00', '7:20', '7:40', '8:00', '8:30', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
                    vueltaTitulo: 'De Campo Cuatro al CETRAM Cuatro Caminos, Andén 3',
                    vuelta: ['11:10', '11:50', '12:30', '13:00', '13:20', '13:40', '14:00', '14:20', '14:40', '15:00', '15:40', '16:20', '17:00', '17:40', '18:20', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · CETRAM Cuatro Caminos a Campo Cuatro',
                    ida: ['7:00'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro al CETRAM Cuatro Caminos',
                    vuelta: ['12:30', '13:40', '15:10']
                }
            }
        },
        {
            id: 'politecnico',
            nombre: 'Politécnico',
            tarifaBase: '$15.50',
            tarifaNocturna: null,
            horaCambioTarifa: null,
            resumenTarifas: '$15.50 tarifa plana',
            nota: 'Ascensos: Metro Politécnico, Metrobús San José de la Escalera, Ceylán, Puente Jardines del Recuerdo y Cementos. Descensos avisando al subir.',
            paradasHaciaC4: [
                { lugar: 'Metro Politécnico · Andén 1', detalle: 'Atrás de la Ruta 106' },
                { lugar: 'Metrobús San José de la Escalera / Ceylán', detalle: 'Ascensos autorizados' },
                { lugar: 'Puente Jardines del Recuerdo / Cementos', detalle: 'Ascensos autorizados' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Andén 4', detalle: 'Salida hacia Metro Politécnico' },
                { lugar: 'Trayecto de regreso', detalle: 'Descensos donde el alumnado lo requiera avisando al subir' },
                { lugar: 'Metro Politécnico', detalle: 'Destino final' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De Metro Politécnico a Campo Cuatro, Andén 1',
                    ida: ['5:45', '6:00', '6:15', '6:30', '6:45', '6:50', '7:00', '7:20', '8:00', '8:30', '9:00', '9:30', '10:00', '11:00', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '16:00', '17:20'],
                    vueltaTitulo: 'De Campo Cuatro a Metro Politécnico, Andén 4',
                    vuelta: ['11:10', '12:00', '12:30', '13:00', '13:20', '13:40', '14:00', '14:20', '14:40', '15:00', '15:30', '16:00', '16:40', '17:20', '18:10', '19:00', '20:00', '20:45', '21:30']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · Metro Politécnico a Campo Cuatro',
                    ida: ['7:00'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a Metro Politécnico',
                    vuelta: ['12:30', '13:30', '14:30', '15:30']
                }
            }
        },
        {
            id: 'huehuetoca',
            nombre: 'Huehuetoca (Teoloyucan y Coyotepec)',
            tarifaBase: '$10.00',
            tarifaNocturna: null,
            horaCambioTarifa: null,
            resumenTarifas: '$10.00 tarifa plana',
            nota: 'Servicio ordinario tradicional. Presentar credencial UNAM.',
            paradasHaciaC4: [
                { lugar: 'Huehuetoca → Teoloyucan y Coyotepec', detalle: 'Servicio ordinario tradicional' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro', detalle: 'Salida hacia Huehuetoca' },
                { lugar: 'Coyotepec y Teoloyucan → Huehuetoca', detalle: 'Servicio ordinario tradicional' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De Huehuetoca a Campo Cuatro',
                    ida: ['Servicio ordinario tradicional'],
                    vueltaTitulo: 'De Campo Cuatro a Huehuetoca',
                    vuelta: ['Servicio ordinario tradicional']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · Huehuetoca a Campo Cuatro',
                    ida: ['Consultar servicio ordinario tradicional'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a Huehuetoca',
                    vuelta: ['Consultar servicio ordinario tradicional']
                }
            }
        },
        {
            id: 'rosario',
            nombre: 'Rosario',
            tarifaBase: '$15.50',
            tarifaNocturna: null,
            horaCambioTarifa: null,
            resumenTarifas: '$15.50 tarifa plana',
            nota: 'Con poca afluencia se moverá sin costo a Cementos para tomar Toreo o Politécnico. Unidad en toril 15 min antes.',
            paradasHaciaC4: [
                { lugar: 'Rosario · Dársena C', detalle: 'Salida 6:10' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Andén 5', detalle: 'Salida 13:30' },
                { lugar: 'Rosario', detalle: 'Destino final' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De Rosario a Campo Cuatro, Dársena C',
                    ida: ['6:10'],
                    vueltaTitulo: 'De Campo Cuatro a Rosario, Andén 5',
                    vuelta: ['13:30']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · Rosario a Campo Cuatro',
                    ida: ['Sin horario sabatino publicado'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a Rosario',
                    vuelta: ['Sin horario sabatino publicado']
                }
            }
        },
        {
            id: 'la-quebrada',
            nombre: 'La Quebrada',
            tarifaBase: '$10.00',
            tarifaNocturna: null,
            horaCambioTarifa: null,
            resumenTarifas: '$10.00 tarifa plana',
            nota: 'Presentar credencial UNAM para abordar.',
            paradasHaciaC4: [
                { lugar: 'Puente de la Quebrada', detalle: 'Antes de la estación Mexibús Lechería (6:00 y 6:20)' },
                { lugar: 'Campo Cuatro', detalle: 'Destino en plantel' }
            ],
            paradasDesdeC4: [
                { lugar: 'Campo Cuatro · Afuera de puerta 3', detalle: 'Salida 13:30' },
                { lugar: 'La Quebrada', detalle: 'Destino final' }
            ],
            horarios: {
                semana: {
                    idaTitulo: 'De La Quebrada a Campo Cuatro (Puente de la Quebrada)',
                    ida: ['6:00', '6:20'],
                    vueltaTitulo: 'De Campo Cuatro a La Quebrada (Afuera de puerta 3)',
                    vuelta: ['13:30']
                },
                sabatino: {
                    idaTitulo: 'Sabatino · La Quebrada a Campo Cuatro',
                    ida: ['Sin horario sabatino publicado'],
                    vueltaTitulo: 'Sabatino · Campo Cuatro a La Quebrada',
                    vuelta: ['Sin horario sabatino publicado']
                }
            }
        }
    ];

    const AVISOS_BASE_FESC = [
        {
            id: 'base-1',
            titulo: '🪪 Identificación UNAM obligatoria',
            desc: 'Si el alumno o personal de la UNAM se rehúsa a presentar su identificación, se le negará el acceso.',
            hora: 'Aviso oficial',
            esReporte: false
        },
        {
            id: 'base-2',
            titulo: '🌙 Tarifa nocturna (después de 18:30 hrs)',
            desc: 'Suburbano sube de $3.00 a $6.00 e Intercampus sube de $3.00 a $8.00.',
            hora: 'Aviso oficial',
            esReporte: false
        },
        {
            id: 'base-3',
            titulo: '⏱️ Puntualidad en toriles',
            desc: 'Las unidades asignadas deben estar en su toril 15 minutos antes de la hora de salida.',
            hora: 'Aviso oficial',
            esReporte: false
        }
    ];

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = String(text ?? '');
        return div.innerHTML;
    }

    function loadSavedReports() {
        try {
            const raw = localStorage.getItem(STORAGE_REPORTS_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (_err) {
            return [];
        }
    }

    function saveReportsToStorage(list) {
        try {
            localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(list));
        } catch (_err) {
            // Ignorar si almacenamiento está bloqueado
        }
    }

    function loadNotifications() {
        try {
            const raw = localStorage.getItem(STORAGE_NOTIFS_KEY);
            const parsed = raw ? JSON.parse(raw) : null;
            if (Array.isArray(parsed) && parsed.length) return parsed;
        } catch (_err) {
            // Ignorar
        }
        return [...AVISOS_BASE_FESC];
    }

    function saveNotificationsToStorage(list) {
        try {
            localStorage.setItem(STORAGE_NOTIFS_KEY, JSON.stringify(list));
        } catch (_err) {
            // Ignorar
        }
    }

    let currentRouteId = RUTAS_FESC[0].id;
    let currentDirection = 'to-c4';
    let currentDayType = new Date().getDay() === 6 ? 'saturday' : 'weekday';
    let searchFilter = '';
    let selectedReportFilter = 'ALL';
    let reportesGuardados = loadSavedReports();
    let notificacionesGuardadas = loadNotifications();

    const routeSelect = document.getElementById('route-select');
    const formRouteSelect = document.getElementById('select-route');
    const filterReportsSelect = document.getElementById('filter-reports-route');
    const btnWeekday = document.getElementById('day-weekday');
    const btnSaturday = document.getElementById('day-saturday');
    const notifBadge = document.getElementById('notif-badge');
    const notifCountEl = document.getElementById('notif-count');

    function syncDayToggleButtons() {
        btnWeekday.classList.toggle('active', currentDayType === 'weekday');
        btnSaturday.classList.toggle('active', currentDayType === 'saturday');
    }

    function parseMinutes(timeStr) {
        const match = /^(\d{1,2}):(\d{2})$/.exec((timeStr || '').trim());
        if (!match) return null;
        return Number(match[1]) * 60 + Number(match[2]);
    }

    function getFareForNow(ruta, now) {
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        const cutoff = parseMinutes(ruta.horaCambioTarifa);

        if (ruta.tarifaNocturna && cutoff !== null && nowMinutes >= cutoff) {
            return {
                monto: ruta.tarifaNocturna,
                esNocturna: true,
                etiqueta: `${ruta.tarifaNocturna} (Nocturna)`
            };
        }

        return {
            monto: ruta.tarifaBase,
            esNocturna: false,
            etiqueta: ruta.tarifaNocturna ? `${ruta.tarifaBase} (Diurna)` : `${ruta.tarifaBase} plana`
        };
    }

    function getNextDeparture(timesArray, now) {
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        const numericTimes = timesArray
            .map(t => ({ label: t, mins: parseMinutes(t) }))
            .filter(item => item.mins !== null);

        if (!numericTimes.length) {
            return { hora: null, minutosRestantes: null, estado: 'Horario fijo / no publicado' };
        }

        const upcoming = numericTimes.find(item => item.mins >= nowMinutes);
        if (upcoming) {
            return {
                hora: upcoming.label,
                minutosRestantes: upcoming.mins - nowMinutes,
                estado: 'Programada'
            };
        }

        return {
            hora: null,
            minutosRestantes: null,
            estado: 'Sin más salidas hoy'
        };
    }

    function populateRouteSelectors() {
        routeSelect.innerHTML = RUTAS_FESC.map(r => `<option value="${r.id}">${r.nombre}</option>`).join('');
        formRouteSelect.innerHTML = RUTAS_FESC.map(r => `<option value="${r.nombre}">${r.nombre}</option>`).join('');
        filterReportsSelect.innerHTML =
            '<option value="ALL">Todas las rutas</option>' +
            RUTAS_FESC.map(r => `<option value="${r.nombre}">${r.nombre}</option>`).join('');
    }

    // NOTIFICACIONES (Panel campana con borrado individual y limpieza)
    function renderNotifications() {
        const notifList = document.getElementById('notification-list');
        if (!notifList) return;

        if (notifCountEl) {
            notifCountEl.textContent = String(notificacionesGuardadas.length);
        }

        if (!notificacionesGuardadas.length) {
            notifList.innerHTML = '<p class="empty-state">No hay anuncios pendientes.</p>';
            return;
        }

        notifList.innerHTML = notificacionesGuardadas.map(n => `
            <div class="notif-item ${n.esReporte ? 'is-report-notif' : ''}">
                <div class="notif-top-row">
                    <p class="notif-title">${escapeHtml(n.titulo)}</p>
                    <button type="button" class="delete-notif-btn" data-notif-id="${escapeHtml(n.id)}" title="Borrar anuncio">×</button>
                </div>
                <p class="notif-desc">${escapeHtml(n.desc)}</p>
                ${n.hora ? `<p class="saved-report-meta">${escapeHtml(n.hora)}</p>` : ''}
            </div>
        `).join('');

        notifList.querySelectorAll('.delete-notif-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idToDelete = btn.getAttribute('data-notif-id');
                notificacionesGuardadas = notificacionesGuardadas.filter(item => item.id !== idToDelete);
                saveNotificationsToStorage(notificacionesGuardadas);
                renderNotifications();
            });
        });
    }

    function pushReportNotification(reporte) {
        const nuevaNotif = {
            id: `rep-${reporte.id}`,
            titulo: `📣 ${reporte.tipo}`,
            desc: `Ruta: ${reporte.ruta}`,
            hora: reporte.fechaHora,
            esReporte: true
        };

        notificacionesGuardadas.unshift(nuevaNotif);
        saveNotificationsToStorage(notificacionesGuardadas);
        renderNotifications();

        if (notifBadge) {
            notifBadge.style.display = 'block';
        }
    }

    document.getElementById('clear-notifications-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const hayReportes = notificacionesGuardadas.some(n => n.esReporte);
        if (hayReportes) {
            // Primero limpia los reportes generados dejando los avisos oficiales base
            notificacionesGuardadas = [...AVISOS_BASE_FESC];
        } else {
            // Si ya solo estaban los base, vacía todo
            notificacionesGuardadas = [];
        }
        saveNotificationsToStorage(notificacionesGuardadas);
        renderNotifications();
        if (notifBadge) notifBadge.style.display = 'none';
    });

    // RENDER PRINCIPAL EN VIVO
    function renderLiveApp() {
        const now = new Date();
        const ruta = RUTAS_FESC.find(r => r.id === currentRouteId) || RUTAS_FESC[0];
        const q = searchFilter.trim().toLowerCase();

        const clockStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
        document.getElementById('live-clock').textContent = clockStr;

        const fareInfo = getFareForNow(ruta, now);
        const fareEl = document.getElementById('current-fare-badge');
        fareEl.textContent = fareInfo.etiqueta;
        fareEl.classList.toggle('night-fare', fareInfo.esNocturna);

        const daySchedule = currentDayType === 'weekday' ? ruta.horarios.semana : ruta.horarios.sabatino;
        const activeTimes = currentDirection === 'to-c4' ? daySchedule.ida : daySchedule.vuelta;
        const nextInfo = getNextDeparture(activeTimes, now);

        const nextDepEl = document.getElementById('next-departure-badge');
        const etaTextEl = document.getElementById('live-eta-text');

        if (nextInfo.hora) {
            nextDepEl.textContent = `${nextInfo.hora} hrs`;
            if (nextInfo.minutosRestantes === 0) {
                etaTextEl.textContent = `Unidad saliendo ahora (${nextInfo.hora} hrs) · Cobro vigente: ${fareInfo.monto}`;
            } else {
                etaTextEl.textContent = `Próxima salida en ${nextInfo.minutosRestantes} min (${nextInfo.hora} hrs) · Cobro: ${fareInfo.monto}`;
            }
        } else {
            nextDepEl.textContent = '--:--';
            etaTextEl.textContent = `${nextInfo.estado} · Cobro vigente: ${fareInfo.monto}`;
        }

        document.getElementById('active-route-badge').textContent = ruta.nombre;
        document.getElementById('route-note').textContent = ruta.nota;

        const rawStops = currentDirection === 'to-c4' ? ruta.paradasHaciaC4 : ruta.paradasDesdeC4;
        const stopsWithEta = rawStops.map((stop, idx) => {
            if (nextInfo.minutosRestantes === null) {
                return { ...stop, etaLabel: 'Sin salida', dotClass: 'dot-later', tagClass: '', isActive: false };
            }

            const etaMin = nextInfo.minutosRestantes + idx * 4;
            if (etaMin <= 4) {
                return {
                    ...stop,
                    etaLabel: etaMin === 0 ? '¡Sale ya!' : `~${etaMin} min`,
                    dotClass: 'dot-imminent',
                    tagClass: 'imminent',
                    isActive: true
                };
            }
            if (etaMin <= 14) {
                return {
                    ...stop,
                    etaLabel: `~${etaMin} min`,
                    dotClass: 'dot-approaching',
                    tagClass: 'approaching',
                    isActive: false
                };
            }
            return {
                ...stop,
                etaLabel: `~${etaMin} min`,
                dotClass: 'dot-later',
                tagClass: '',
                isActive: false
            };
        });

        const filteredStops = q
            ? stopsWithEta.filter(p => `${p.lugar} ${p.detalle}`.toLowerCase().includes(q))
            : stopsWithEta;

        const timelineEl = document.getElementById('stops-timeline');
        timelineEl.innerHTML = filteredStops.length
            ? filteredStops.map(p => `
                <div class="timeline-item ${p.isActive ? 'is-active-stop' : ''}">
                    <span class="timeline-dot ${p.dotClass}"></span>
                    <div class="stop-top-row">
                        <p class="stop-title">${escapeHtml(p.lugar)}</p>
                        <span class="stop-eta-tag ${p.tagClass}">${escapeHtml(p.etaLabel)}</span>
                    </div>
                    <p class="stop-subtitle">${escapeHtml(p.detalle)}</p>
                </div>
            `).join('')
            : '<p class="empty-state">No hay paradas que coincidan con tu búsqueda.</p>';

        document.getElementById('schedule-fare-hint').textContent =
            `Tarifa actual (${clockStr}): ${fareInfo.etiqueta} · ${ruta.resumenTarifas}`;

        const idaTimes = q ? daySchedule.ida.filter(h => h.toLowerCase().includes(q)) : daySchedule.ida;
        const vueltaTimes = q ? daySchedule.vuelta.filter(h => h.toLowerCase().includes(q)) : daySchedule.vuelta;

        const renderChips = (list, isActiveDirection) => {
            if (!list.length) return '<span class="empty-state">Sin coincidencias</span>';
            return list.map(h => {
                const isNext = isActiveDirection && nextInfo.hora === h;
                return `<span class="time-chip ${isNext ? 'next-chip' : ''}">${escapeHtml(h)}</span>`;
            }).join('');
        };

        document.getElementById('schedule-list').innerHTML = `
            <div class="direction-block">
                <p class="direction-title">${escapeHtml(daySchedule.idaTitulo)}</p>
                <div class="times-grid">${renderChips(idaTimes, currentDirection === 'to-c4')}</div>
            </div>
            <div class="direction-block">
                <p class="direction-title">${escapeHtml(daySchedule.vueltaTitulo)}</p>
                <div class="times-grid">${renderChips(vueltaTimes, currentDirection === 'from-c4')}</div>
            </div>
        `;
    }

    // REPORTES GUARDADOS
    const reportForm = document.getElementById('report-form');
    const reportStatus = document.getElementById('report-status');
    const savedReportsBox = document.getElementById('saved-reports-box');
    const savedReportsList = document.getElementById('saved-reports-list');
    const reportsCountEl = document.getElementById('reports-count');

    function renderSavedReports() {
        reportsCountEl.textContent = String(reportesGuardados.length);

        if (!reportesGuardados.length) {
            savedReportsBox.style.display = 'none';
            savedReportsList.innerHTML = '';
            return;
        }

        savedReportsBox.style.display = 'block';

        const visibleReports = selectedReportFilter === 'ALL'
            ? reportesGuardados
            : reportesGuardados.filter(r => r.ruta === selectedReportFilter);

        if (!visibleReports.length) {
            savedReportsList.innerHTML = '<p class="empty-state">No hay reportes para esa ruta.</p>';
            return;
        }

        savedReportsList.innerHTML = visibleReports.map(r => `
            <div class="saved-report-item">
                <div class="saved-report-header">
                    <div>
                        <strong>${escapeHtml(r.ruta)}</strong> · ${escapeHtml(r.tipo)}
                    </div>
                    <button type="button" class="delete-single-report" data-id="${escapeHtml(r.id)}" title="Eliminar reporte">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <p>${escapeHtml(r.desc)}</p>
                <p class="saved-report-meta">${escapeHtml(r.fechaHora)}</p>
            </div>
        `).join('');

        savedReportsList.querySelectorAll('.delete-single-report').forEach(btn => {
            btn.addEventListener('click', () => {
                const idToRemove = btn.getAttribute('data-id');
                reportesGuardados = reportesGuardados.filter(item => item.id !== idToRemove);
                saveReportsToStorage(reportesGuardados);
                renderSavedReports();
            });
        });
    }

    filterReportsSelect.addEventListener('change', (e) => {
        selectedReportFilter = e.target.value;
        renderSavedReports();
    });

    document.getElementById('export-reports-btn').addEventListener('click', () => {
        if (!reportesGuardados.length) return;
        const blob = new Blob([JSON.stringify(reportesGuardados, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'reportes_rutabus_fesc.json';
        link.click();
        URL.revokeObjectURL(url);
    });

    document.getElementById('clear-reports-btn').addEventListener('click', () => {
        reportesGuardados = [];
        saveReportsToStorage(reportesGuardados);
        renderSavedReports();
        reportStatus.textContent = 'Historial de reportes borrado.';
    });

    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const desc = document.getElementById('report-description').value.trim();
        if (!desc) return;

        const now = new Date();
        const nuevoReporte = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            ruta: formRouteSelect.value,
            tipo: document.getElementById('select-problem').value,
            desc,
            fechaHora: now.toLocaleString('es-MX', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        reportesGuardados.unshift(nuevoReporte);
        saveReportsToStorage(reportesGuardados);
        renderSavedReports();
        pushReportNotification(nuevoReporte);

        reportStatus.textContent = 'Reporte guardado y publicado en notificaciones.';
        reportForm.reset();
    });

    // NAVEGACIÓN INFERIOR Y CONTROLES
    const navButtons = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetView = button.getAttribute('data-view');
            viewSections.forEach(sec => sec.classList.remove('active-view'));
            document.getElementById(`view-${targetView}`).classList.add('active-view');
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    routeSelect.addEventListener('change', (e) => {
        currentRouteId = e.target.value;
        renderLiveApp();
    });

    const btnToC4 = document.getElementById('dir-to-c4');
    const btnFromC4 = document.getElementById('dir-from-c4');

    btnToC4.addEventListener('click', () => {
        currentDirection = 'to-c4';
        btnToC4.classList.add('active');
        btnFromC4.classList.remove('active');
        renderLiveApp();
    });

    btnFromC4.addEventListener('click', () => {
        currentDirection = 'from-c4';
        btnFromC4.classList.add('active');
        btnToC4.classList.remove('active');
        renderLiveApp();
    });

    btnWeekday.addEventListener('click', () => {
        currentDayType = 'weekday';
        syncDayToggleButtons();
        renderLiveApp();
    });

    btnSaturday.addEventListener('click', () => {
        currentDayType = 'saturday';
        syncDayToggleButtons();
        renderLiveApp();
    });

    const searchToggleBtn = document.getElementById('search-toggle-btn');
    const searchBox = document.getElementById('search-box');
    const searchInput = document.getElementById('search-input');

    searchToggleBtn.addEventListener('click', () => {
        searchBox.classList.toggle('active');
        if (searchBox.classList.contains('active')) {
            searchInput.focus();
        } else {
            searchInput.value = '';
            searchFilter = '';
            renderLiveApp();
        }
    });

    searchInput.addEventListener('input', (e) => {
        searchFilter = e.target.value;
        renderLiveApp();
    });

    const notificationBtn = document.getElementById('notification-btn');
    const notificationPanel = document.getElementById('notification-panel');
    const closeNotifications = document.getElementById('close-notifications');

    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationPanel.classList.toggle('active');
        if (notifBadge) notifBadge.style.display = 'none';
    });

    closeNotifications.addEventListener('click', () => {
        notificationPanel.classList.remove('active');
    });

    document.addEventListener('click', (e) => {
        if (
            notificationPanel.classList.contains('active') &&
            !notificationPanel.contains(e.target) &&
            !notificationBtn.contains(e.target)
        ) {
            notificationPanel.classList.remove('active');
        }
    });

    populateRouteSelectors();
    syncDayToggleButtons();
    renderNotifications();
    renderSavedReports();
    renderLiveApp();

  setInterval(renderLiveApp, 30000);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
});
