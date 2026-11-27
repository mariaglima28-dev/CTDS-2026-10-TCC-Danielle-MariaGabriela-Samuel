        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#c0576f',
                        'primary-hover': '#a8485e',
                        secondary: '#8daec3',
                        'secondary-hover': '#7398b0',
                        'bg-main': '#ffe4c4',
                        'bg-cream': '#fff8f0',
                        'bg-card': '#ffffff',
                        'bg-accent': '#daf0f2',
                        'text-dark': '#2d3748',
                        'text-muted': '#64748b',
                        'border-color': '#f0e2d5'
                    },
                    fontFamily: {
                        sans: ['Plus Jakarta Sans', 'sans-serif'],
                    }
                }
            }
        }

        // Injeção direta dos dados reais obtidos da Base de Dados via PHP
        const dadosEscola = <?= $jsonDadosEscola ?>;

        let filtroEtapaAtiva = 'todas';
        let turmaSelecionadaObj = dadosEscola.length > 0 ? dadosEscola[0] : null;
        let instGraficoChart = null;

        window.onload = function() {
            if (dadosEscola.length > 0) {
                renderizarGrafico();
                atualizarDashboardGeral();
            } else {
                console.warn('Nenhuma turma ou nota cadastrada na base de dados.');
            }
        };

        // Controlo do Drawer Lateral
        function abrirAba() {
            document.getElementById("abaLateral").classList.add("aberta");
            document.getElementById("overlay").classList.add("ativo");
        }

        function fecharAba() {
            document.getElementById("abaLateral").classList.remove("aberta");
            document.getElementById("overlay").classList.remove("ativo");
        }

        // Filtro por Etapa de Ensino
        function filtrarEtapa(etapa) {
            filtroEtapaAtiva = etapa;

            ['btnEtapaTodas', 'btnEtapaEFI', 'btnEtapaEFII', 'btnEtapaEM'].forEach(btnId => {
                const btn = document.getElementById(btnId);
                if (btn) {
                    btn.className = "px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-primary transition";
                }
            });

            if (etapa === 'todas') document.getElementById('btnEtapaTodas').className = "px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs bg-primary text-white";
            if (etapa === 'EFI') document.getElementById('btnEtapaEFI').className = "px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs bg-primary text-white";
            if (etapa === 'EFII') document.getElementById('btnEtapaEFII').className = "px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs bg-primary text-white";
            if (etapa === 'EM') document.getElementById('btnEtapaEM').className = "px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs bg-primary text-white";

            atualizarDashboardGeral();
        }

        function obterDadosFiltrados() {
            if (filtroEtapaAtiva === 'todas') return dadosEscola;
            return dadosEscola.filter(t => t.etapa === filtroEtapaAtiva);
        }

        // Atualização da interface e estatísticas
        function atualizarDashboardGeral() {
            const turmas = obterDadosFiltrados();

            if (turmas.length > 0) {
                const turmasValidas = turmas.filter(t => t.media > 0);

                if (turmasValidas.length > 0) {
                    const somaMedias = turmasValidas.reduce((acc, t) => acc + t.media, 0);
                    const mediaGeral = (somaMedias / turmasValidas.length).toFixed(1);

                    const maiorT = [...turmasValidas].sort((a, b) => b.media - a.media)[0];
                    const menorT = [...turmasValidas].sort((a, b) => a.media - b.media)[0];

                    document.getElementById('kpiMediaGeral').innerText = mediaGeral;
                    document.getElementById('kpiMaiorMediaTurma').innerText = maiorT.nome;
                    document.getElementById('kpiMaiorMediaValor').innerText = `Nota Média: ${maiorT.media.toFixed(1)} / 10.0`;
                    document.getElementById('kpiMenorMediaTurma').innerText = menorT.nome;
                    document.getElementById('kpiMenorMediaValor').innerText = `Nota Média: ${menorT.media.toFixed(1)} / 10.0`;
                }

                if (!turmaSelecionadaObj || !turmas.some(t => t.id === turmaSelecionadaObj.id)) {
                    turmaSelecionadaObj = turmas[0];
                }
            }

            atualizarGraficoChart(turmas);
            if (turmaSelecionadaObj) {
                atualizarPainelDetalhes(turmaSelecionadaObj);
            }
            atualizarTabelaComparativa(turmas);
        }

        // Renderização Inicial do Chart.js
        function renderizarGrafico() {
            const ctx = document.getElementById('graficoDesempenhoTurmas').getContext('2d');
            const turmas = obterDadosFiltrados();

            const labels = turmas.map(t => t.nome);
            const dataValores = turmas.map(t => t.media);
            const coresBarras = turmas.map(t => (turmaSelecionadaObj && t.id === turmaSelecionadaObj.id) ? '#c0576f' : '#8daec3');

            instGraficoChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Nota Média da Turma',
                        data: dataValores,
                        backgroundColor: coresBarras,
                        hoverBackgroundColor: '#a8485e',
                        borderRadius: 8,
                        borderSkipped: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return ` Média: ${context.raw} / 10.0`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            min: 0.0,
                            max: 10.0,
                            grid: {
                                color: '#f1f5f9'
                            },
                            ticks: {
                                font: {
                                    family: 'Plus Jakarta Sans',
                                    size: 11
                                },
                                color: '#64748b'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                font: {
                                    family: 'Plus Jakarta Sans',
                                    size: 11,
                                    weight: '600'
                                },
                                color: '#334155'
                            }
                        }
                    },
                    onClick: (event, elements) => {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const turmasAtuais = obterDadosFiltrados();
                            const turmaClicada = turmasAtuais[index];
                            if (turmaClicada) {
                                selecionarTurmaParaDetalhes(turmaClicada.id);
                            }
                        }
                    }
                }
            });
        }

        function atualizarGraficoChart(turmas) {
            if (!instGraficoChart) return;

            instGraficoChart.data.labels = turmas.map(t => t.nome);
            instGraficoChart.data.datasets[0].data = turmas.map(t => t.media);
            instGraficoChart.data.datasets[0].backgroundColor = turmas.map(t => (turmaSelecionadaObj && t.id === turmaSelecionadaObj.id) ? '#c0576f' : '#8daec3');
            instGraficoChart.update();
        }

        // Seleção de turma para detalhar no painel lateral
        function selecionarTurmaParaDetalhes(turmaId) {
            const t = dadosEscola.find(x => x.id === String(turmaId));
            if (t) {
                turmaSelecionadaObj = t;
                atualizarPainelDetalhes(t);

                const turmasAtuais = obterDadosFiltrados();
                if (instGraficoChart) {
                    instGraficoChart.data.datasets[0].backgroundColor = turmasAtuais.map(x => x.id === t.id ? '#c0576f' : '#8daec3');
                    instGraficoChart.update();
                }
            }
        }

        // Atualização do painel lateral de detalhes
        function atualizarPainelDetalhes(turma) {
            if (!turma) return;

            document.getElementById('detalheTurmaNome').innerText = turma.nome;
            document.getElementById('detalheTurmaMedia').innerText = turma.media.toFixed(1);
            document.getElementById('detalheTurmaFreq').innerText = turma.freq;
            document.getElementById('detalheTurmaObs').innerText = `"${turma.obs}"`;

            const badge = document.getElementById('detalheTurmaBadge');
            if (turma.media >= 8.5) {
                badge.className = "text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full";
                badge.innerText = "Desempenho Alto";
            } else if (turma.media >= 7.5) {
                badge.className = "text-[10px] font-bold bg-teal-100 text-teal-800 px-2.5 py-1 rounded-full";
                badge.innerText = "Desempenho Normal";
            } else {
                badge.className = "text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full";
                badge.innerText = "Atenção Pedagógica";
            }

            const containerDisciplinas= document.getElementById('containerDisciplinasDetalhes');
            containerDisciplinas.innerHTML = '';

            if (turma.disciplinas && Object.keys(turma.disciplinas).length > 0) {
                for (const [disciplina, nota] of Object.entries(turma.disciplinas)) {
                    const perc = (nota / 10) * 100;
                    const corBarra = nota >= 8.0 ? 'bg-primary' : 'bg-amber-500';

                    const div = document.createElement('div');
                    div.className = "space-y-1";
                    div.innerHTML = `
                    <div class="flex justify-between items-center text-slate-700">
                        <span class="font-medium">${disciplina}</span>
                        <strong class="${nota >= 8.0 ? 'text-primary' : 'text-amber-600'}">${nota.toFixed(1)}</strong>
                    </div>
                    <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div class="${corBarra} h-full rounded-full transition-all duration-500" style="width: ${perc}%"></div>
                    </div>
                `;
                    containerDisciplinas.appendChild(div);
                }
            } else {
                containerDisciplinas.innerHTML = `<p class="text-slate-400 text-[11px] italic">Nenhuma nota lançada para esta turma.</p>`;
            }

            const btnDisparo = document.getElementById('btnAcaoDisparoTurma');
            if (btnDisparo) {
                btnDisparo.href = `envio_relatorios.php?turma=${encodeURIComponent(turma.id)}`;
            }
        }

        // Preenchimento da tabela de turmas
        function atualizarTabelaComparativa(turmas) {
            const tbody = document.getElementById('tbodyTurmasComparativo');
            const countEl = document.getElementById('countTurmasTabela');

            if (!tbody) return;
            tbody.innerHTML = '';
            countEl.innerText = turmas.length;

            turmas.forEach(t => {
                const tr = document.createElement('tr');
                tr.className = "hover:bg-rose-50/40 transition cursor-pointer";
                tr.onclick = () => selecionarTurmaParaDetalhes(t.id);

                let badgeCor = "bg-teal-100 text-teal-800";
                let badgeTexto = "Satisfatório";

                if (t.media >= 8.5) {
                    badgeCor = "bg-emerald-100 text-emerald-800";
                    badgeTexto = "Destaque";
                } else if (t.media < 7.5) {
                    badgeCor = "bg-amber-100 text-amber-800";
                    badgeTexto = "Apoio Necessário";
                }

                tr.innerHTML = `
                <td class="p-3">
                    <div class="font-bold text-slate-800">${t.nome}</div>
                    <div class="text-[10px] text-slate-400">ID Turma: ${t.id}</div>
                </td>
                <td class="p-3 text-slate-600 font-medium">${t.etapaNome}</td>
                <td class="p-3 text-center font-semibold text-slate-700">${t.alunos} alunos</td>
                <td class="p-3 text-center font-extrabold text-primary text-sm">${t.media.toFixed(1)}</td>
                <td class="p-3 text-center font-semibold text-teal-800">${t.freq}</td>
                <td class="p-3 text-center">
                    <span class="text-[10px] font-bold px-2.5 py-1 rounded-full ${badgeCor}">${badgeTexto}</span>
                </td>
                <td class="p-3 text-center">
                    <button onclick="selecionarTurmaParaDetalhes('${t.id}')" class="text-primary hover:text-rose-800 font-bold text-[11px] bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg transition">
                        <i class="fa-solid fa-chart-line mr-1"></i> Analisar
                    </button>
                </td>
            `;
                tbody.appendChild(tr);
            });
        }