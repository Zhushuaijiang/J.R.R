// app.js - 应用逻辑
class SilmarillionExplorer {
    constructor() {
        this.data = silmarillionData;
        this.currentView = 'family-tree';
        this.init();
    }

    init() {
        this.renderFamilyTree();
        this.bindEvents();
        this.showCharacterDetails('finwe'); // 默认显示芬威详情
        this.renderStoryMap();
    }

    bindEvents() {
        // 绑定标签页切换事件
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // 绑定家族树人物点击事件
        document.addEventListener('click', (e) => {
            if (e.target.closest('.character')) {
                const characterId = e.target.closest('.character').dataset.id;
                this.showCharacterDetails(characterId);
                
                // 更新活动状态
                document.querySelectorAll('.character').forEach(el => {
                    el.classList.remove('active');
                });
                e.target.closest('.character').classList.add('active');
            }
        });
    }

    switchTab(tabName) {
        // 更新标签按钮状态
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // 更新内容面板显示
        document.querySelectorAll('.content-pane').forEach(pane => {
            pane.classList.toggle('active', pane.id === `${tabName}-pane`);
        });

        this.currentView = tabName;

        // 根据当前视图执行特定操作
        if (tabName === 'timeline') {
            this.renderMajorEventsTimeline();
        } else if (tabName === 'story-map') {
            this.renderStoryMap();
        } else if (tabName === 'storylines') {
            this.renderStorylines();
        }
    }

    renderFamilyTree() {
        const treeContainer = document.getElementById('familyTree');
        treeContainer.innerHTML = '';

        // 按代渲染家族树
        this.data.familyTree.generations.forEach((generation, index) => {
            const genElement = document.createElement('div');
            genElement.className = 'generation';
            genElement.innerHTML = `<h3 style="text-align: center; width: 100%; color: #4cc9f0; margin-bottom: 15px;">${generation.name}</h3>`;

            generation.characters.forEach(charId => {
                if (this.data.characters[charId]) {
                    genElement.appendChild(this.createCharacterElement(charId));
                }
            });

            treeContainer.appendChild(genElement);
        });
    }

    createCharacterElement(characterId) {
        const character = this.data.characters[characterId];
        if (!character) return;
        
        const characterElement = document.createElement('div');
        characterElement.className = 'character';
        characterElement.setAttribute('data-id', characterId);
        
        characterElement.innerHTML = `
            <div class="character-box">
                <div class="character-name-tree">${character.name}</div>
                <div class="character-title-tree">${character.title}</div>
            </div>
        `;
        
        return characterElement;
    }

    showCharacterDetails(characterId) {
        const character = this.data.characters[characterId];
        if (!character) return;
        
        // 更新基本信息
        document.getElementById('detailName').textContent = character.name;
        document.getElementById('detailTitle').textContent = character.title;
        
        // 更新概述
        document.getElementById('detailOverview').innerHTML = `<p>${character.overview}</p>`;
        
        // 更新传记
        document.getElementById('detailBio').innerHTML = `<p>${character.bio}</p>`;
        
        // 更新时间线
        const timelineElement = document.getElementById('detailTimeline');
        timelineElement.innerHTML = '';
        
        character.timeline.forEach(item => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-year">${item.year}</div>
                <div class="timeline-content">${item.event}</div>
            `;
            timelineElement.appendChild(timelineItem);
        });
    }

    renderMajorEventsTimeline() {
        const timelineContainer = document.getElementById('majorEventsTimeline');
        timelineContainer.innerHTML = '';

        this.data.majorEvents.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = 'events-timeline-item';
            eventElement.innerHTML = `
                <div class="timeline-year">${event.year}</div>
                <div class="timeline-content">
                    <h4>${event.title}</h4>
                    <p>${event.description}</p>
                    ${event.relatedCharacters && event.relatedCharacters.length > 0 ? 
                      `<div class="related-characters">
                         相关人物: ${event.relatedCharacters.map(id => this.data.characters[id]?.name || id).join(', ')}
                       </div>` : ''}
                </div>
            `;
            timelineContainer.appendChild(eventElement);
        });
    }

    renderStoryMap() {
        const mapContainer = document.getElementById('storyMap');
        if (!mapContainer) return;
        
        mapContainer.innerHTML = '';
        
        // 创建地图容器
        const mapElement = document.createElement('div');
        mapElement.className = 'map-container';
        mapElement.innerHTML = `
            <div class="map-controls">
                <button id="resetView" class="map-control-btn">重置视图</button>
                <div class="map-legend">
                    <div class="legend-item"><span class="legend-color legend-1"></span>维林诺时期</div>
                    <div class="legend-item"><span class="legend-color legend-2"></span>第一纪元</div>
                    <div class="legend-item"><span class="legend-color legend-3"></span>第二纪元</div>
                    <div class="legend-item"><span class="legend-color legend-4"></span>第三纪元</div>
                </div>
            </div>
            <div class="map-grid">
                ${this.data.storyMapLocations.map(location => `
                    <div class="map-location ${location.type || ''}" 
                         style="left: ${location.x}%; top: ${location.y}%;" 
                         data-id="${location.id}"
                         data-name="${location.name}" 
                         data-desc="${location.description}" 
                         data-era="${location.era}"
                         data-significance="${location.significance}"
                         data-type="${location.type || 'location'}">
                        <div class="location-pin"></div>
                        <div class="location-label">${location.name}</div>
                    </div>
                `).join('')}
                
                <!-- 精灵和人类死后去处 -->
                <div class="map-location afterlife" 
                     style="left: 85%; top: 20%;" 
                     data-name="维林诺" 
                     data-desc="精灵的归宿之地，位于阿门洲，是维拉的居住地，也是精灵死后灵魂的归宿。" 
                     data-era="永恒"
                     data-significance="精灵的最终归宿，美丽安详的地方"
                     data-type="afterlife">
                    <div class="location-pin"></div>
                    <div class="location-label">维林诺</div>
                </div>
                
                <div class="map-location afterlife" 
                     style="left: 85%; top: 35%;" 
                     data-name="曼督斯殿堂" 
                     data-desc="精灵死后灵魂首先去往的地方，由曼督斯管理。在这里，精灵灵魂可以得到休息和治愈，之后可以选择重生或前往维林诺。" 
                     data-era="永恒"
                     data-significance="精灵死后的灵魂归宿，曼督斯的居所"
                     data-type="afterlife">
                    <div class="location-pin"></div>
                    <div class="location-label">曼督斯殿堂</div>
                </div>
                
                <div class="map-location afterlife" 
                     style="left: 85%; top: 50%;" 
                     data-name="人类归宿" 
                     data-desc="人类死后去往的地方，一个未知的归宿。与精灵不同，人类死后灵魂会离开阿尔达，去往连维拉都不知道的地方。" 
                     data-era="永恒"
                     data-significance="人类死后的最终归宿，超越阿尔达的存在"
                     data-type="afterlife">
                    <div class="location-pin"></div>
                    <div class="location-label">人类归宿</div>
                </div>
                
                <!-- 连接线 -->
                <svg class="map-connections" width="100%" height="100%">
                    <!-- 刚多林到安格班 -->
                    <line x1="45%" y1="55%" x2="55%" y2="40%" stroke="url(#line-gradient-1)" stroke-width="3" stroke-dasharray="6,6"/>
                    <!-- 多瑞亚斯到安格班 -->
                    <line x1="35%" y1="65%" x2="55%" y2="40%" stroke="url(#line-gradient-1)" stroke-width="3" stroke-dasharray="6,6"/>
                    <!-- 纳国斯隆德到安格班 -->
                    <line x1="30%" y1="60%" x2="55%" y2="40%" stroke="url(#line-gradient-1)" stroke-width="3" stroke-dasharray="6,6"/>
                    <!-- 明霓国斯到多瑞亚斯中心 -->
                    <line x1="33%" y1="67%" x2="35%" y2="65%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 多瑞亚斯到贝烈瑞安德 -->
                    <line x1="35%" y1="65%" x2="40%" y2="60%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 刚多林到贝烈瑞安德 -->
                    <line x1="45%" y1="55%" x2="40%" y2="60%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 纳国斯隆德到贝烈瑞安德 -->
                    <line x1="30%" y1="60%" x2="40%" y2="60%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 贝烈瑞安德到中洲 -->
                    <line x1="40%" y1="60%" x2="50%" y2="50%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 安格班到中洲北部 -->
                    <line x1="55%" y1="40%" x2="50%" y2="50%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 维林诺到中洲（诺多族西迁路径） -->
                    <line x1="85%" y1="20%" x2="50%" y2="50%" stroke="url(#line-gradient-3)" stroke-width="4" stroke-dasharray="12,6"/>
                    <!-- 刚铎到洛汗 -->
                    <line x1="65%" y1="70%" x2="60%" y2="70%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    <!-- 幽谷到刚铎 -->
                    <line x1="55%" y1="60%" x2="65%" y2="70%" stroke="url(#line-gradient-2)" stroke-width="2"/>
                    
                    <!-- 渐变定义 -->
                    <defs>
                        <linearGradient id="line-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#f72585" stop-opacity="0.8"/>
                            <stop offset="100%" stop-color="#b5179e" stop-opacity="0.6"/>
                        </linearGradient>
                        <linearGradient id="line-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#4cc9f0" stop-opacity="0.8"/>
                            <stop offset="100%" stop-color="#4361ee" stop-opacity="0.6"/>
                        </linearGradient>
                        <linearGradient id="line-gradient-3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#7209b7" stop-opacity="0.9"/>
                            <stop offset="100%" stop-color="#3a0ca3" stop-opacity="0.7"/>
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        `;
        
        mapContainer.appendChild(mapElement);
        
        // 添加地点点击事件
        document.querySelectorAll('.map-location').forEach(element => {
            element.addEventListener('click', (e) => {
                const name = e.currentTarget.dataset.name;
                const desc = e.currentTarget.dataset.desc;
                const significance = e.currentTarget.dataset.significance;
                const era = e.currentTarget.dataset.era || "不详";
                const type = e.currentTarget.dataset.type || "地理要素";
                
                // 显示详细信息
                document.getElementById('mapLocationDetails').innerHTML = `
                    <h4>${name}</h4>
                    <p><strong>类型：</strong>${type}</p>
                    <p><strong>时代：</strong>${era}</p>
                    <p><strong>描述：</strong>${desc}</p>
                    <p><strong>意义：</strong>${significance}</p>
                `;
                
                // 高亮选中的地点
                document.querySelectorAll('.map-location').forEach(el => {
                    el.classList.remove('active');
                });
                e.currentTarget.classList.add('active');
            });
        });
        
        // 重置视图按钮
        document.getElementById('resetView').addEventListener('click', () => {
            document.getElementById('mapLocationDetails').innerHTML = '<p>点击地图上的标记以查看地点详情</p>';
            document.querySelectorAll('.map-location').forEach(el => {
                el.classList.remove('active');
            });
        });
    }

    renderStorylines() {
        const storylinesContainer = document.getElementById('storylinesContent');
        if (!storylinesContainer) return;
        
        storylinesContainer.innerHTML = `
            <div class="storyline">
                <h3>${this.data.storylines.elves.name}</h3>
                <p>${this.data.storylines.elves.description}</p>
                <div class="storyline-timeline">
                    ${this.data.storylines.elves.keyEvents.map(event => `
                        <div class="storyline-event">
                            <div class="event-year">${event.year}</div>
                            <div class="event-desc">${event.event}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="race-abilities">
                    <h4>精灵能力</h4>
                    <ul>
                        ${this.data.storylines.elves.abilities.map(ability => `<li>${ability}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="storyline">
                <h3>${this.data.storylines.men.name}</h3>
                <p>${this.data.storylines.men.description}</p>
                <div class="storyline-timeline">
                    ${this.data.storylines.men.keyEvents.map(event => `
                        <div class="storyline-event">
                            <div class="event-year">${event.year}</div>
                            <div class="event-desc">${event.event}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="race-abilities">
                    <h4>人类能力</h4>
                    <ul>
                        ${this.data.storylines.men.abilities.map(ability => `<li>${ability}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="storyline">
                <h3>${this.data.storylines.dwarves.name}</h3>
                <p>${this.data.storylines.dwarves.description}</p>
                <div class="storyline-timeline">
                    ${this.data.storylines.dwarves.keyEvents.map(event => `
                        <div class="storyline-event">
                            <div class="event-year">${event.year}</div>
                            <div class="event-desc">${event.event}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="race-abilities">
                    <h4>矮人能力</h4>
                    <ul>
                        ${this.data.storylines.dwarves.abilities.map(ability => `<li>${ability}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new SilmarillionExplorer();
});