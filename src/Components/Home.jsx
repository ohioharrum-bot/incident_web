import React, { useState, useEffect } from 'react';

const IncidentOverview = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = () => {
      if (event.key === 'Escape') {
        setIsPropertiesOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div style={styles.body}>
      <nav style={styles.sidebar}>
        <div style={{ ...styles.sIcon, ...styles.active }}>🔍</div>
        <div style={styles.sIcon}>🏠︎</div>
        <div style={styles.spacer}>⚠️</div>
        <div style={styles.sIcon}>?</div>
        <div style={styles.avatarSm}>A</div>
        <div style={{ ...styles.sIcon, fontSize: '18px', color: '#777' }}>≡</div>
      </nav>

      <div style={styles.main}>
        <div style={styles.topbar}>
          <div style={styles.breadcrumb}>
            <span>Incidents</span>
            <span style={styles.fire}>🔥</span>
            <span style={styles.sep}>›</span>
            <span style={styles.inc}>INC-5</span>
            <span style={styles.copy}>⧉</span>
          </div>
          <div style={styles.topbarRight}>
            <div style={styles.bell}>🔔</div>
            <div style={styles.avatarTop}>A</div>
          </div>
        </div>

        <div style={styles.contentArea}>
          <div style={styles.leftPanel}>
            <div style={styles.tabsRow}>
              <div
                style={{ ...styles.tab, ...(activeTab === 0 ? styles.tabActive : {}) }}
                onClick={() => setActiveTab(0)}
              >
                Overview
              </div>
              <div
                style={{ ...styles.tab, ...(activeTab === 1 ? styles.tabActive : {}) }}
                onClick={() => setActiveTab(1)}
              >
                Escalations & Follow-Up
              </div>
              <div style={styles.tabsSpacer}></div>
              <div style={styles.tabsActions}>
                <button style={styles.downloadBtn}>▦⬇</button>
                <button style={styles.shareBtn}>💬 Share Update with Reporter</button>
                <div style={styles.statusPill}>
                  <span style={styles.sdot}></span>
                  Status
                  <span style={styles.sSep}>|</span>
                  <span style={styles.sTriage}>Triage</span>
                  <span style={styles.sCaret}></span>
                </div>
              </div>
            </div>

            {activeTab === 0 && (
              <div style={styles.tabPanel}>
                <div style={styles.leftScroll}>
                  <div style={styles.banner}>
                    <span style={styles.bannerInfo}>ⓘ</span>
                    <div style={styles.bannerText}>
                      <strong>Incident Reported 5 hours ago</strong> · 06:34 AM – 14 Jan 2026
                    </div>
                    <div style={styles.bannerActions}>
                      <button style={{ ...styles.btn, ...styles.btnPrimary }}>Assign Incident</button>
                      <button style={{ ...styles.btn, ...styles.btnOutline }}>Update Status</button>
                      <button style={{ ...styles.btn, ...styles.btnOutline }}>Create an Action</button>
                      <button
                        style={styles.propertiesToggle}
                        onClick={() => setIsPropertiesOpen(!isPropertiesOpen)}
                        aria-controls="propertiesDrawer"
                        aria-expanded={isPropertiesOpen}
                      >
                        <span style={styles.gridI}>⊞</span>
                        <span>Properties</span>
                      </button>
                    </div>
                  </div>

                  <div style={styles.secs}>
                    <div style={styles.secHead}>
                      <span style={styles.chev}>∨</span>
                      <span style={styles.secTitle}>Incident Description</span>
                      <span style={styles.repAt}>Reported at 06:34 AM · 12 Jan 2026</span>
                    </div>
                    <p style={styles.desc}>Risk of fire was noticed in the electrical room of the building this morning. There was a strong burning smell coming from the main wiring panel, and light smoke was visible near the ceiling. One of the cables appeared damaged and was sparking occasionally.</p>
                    <p style={styles.desc}>People nearby were asked to move away as a precaution. The power supply to the area was not turned off because no authorized staff were available at the time. The situation seemed unsafe and could lead to a fire if not addressed urgently.

                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Assumenda natus neque, modi sequi quasi non nam cupiditate quis explicabo ullam ipsum reiciendis dolorum id autem iure et numquam laborum est.

                      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab, architecto cupiditate. Minima error iste laboriosam nemo voluptates. Iste quisquam, ullam blanditiis, aliquid et magni rem aut similique vero dolore officia. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut tempora consectetur at sint quam rerum esse numquam nemo quidem quis itaque vero totam quo illo autem magni, fuga libero inventore.

                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste in iusto explicabo voluptas. Cum vitae, eaque quidem maxime dolor architecto placeat fugiat, est officia excepturi laboriosam nemo quis quasi consequatur?   Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus odio repudiandae doloremque eos cum nihil, quo nisi voluptates iure libero aliquid iusto explicabo nam ea cupiditate magnam eligendi laudantium dicta!   

                      Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo ab officiis quidem amet? Eveniet libero blanditiis velit odit voluptatibus. Inventore temporibus rem error suscipit nam doloribus officiis ullam. Ut, veniam!

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, vero repellat dolore facere illum corrupti rerum obcaecati porro, voluptatibus aperiam doloribus reiciendis quisquam doloremque, recusandae quaerat modi reprehenderit ut dignissimos!

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum, debitis. Iste beatae veritatis sapiente error reiciendis doloribus, ullam perferendis at tempore est possimus officiis voluptatum vitae animi ad nisi. Velit. 
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam sed nisi aut ipsa. Eos in, recusandae quos, quam consectetur at tenetur, aut ut ullam obcaecati veritatis sequi nobis excepturi? Soluta?

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime ipsam, officiis officia rem unde vero accusamus qui ea dolores nulla quasi eum eos hic asperiores! Officia culpa temporibus neque eum.

                      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti vitae rerum suscipit laboriosam nihil aliquid! Sed nihil, autem laudantium amet ea ullam facilis ratione, numquam aperiam temporibus ab facere iure?

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam perspiciatis consequuntur sunt, necessitatibus harum nulla itaque ea aspernatur cum minus similique unde nisi dolorem ipsam recusandae iste illum. Amet, mollitia.

                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum, culpa sit aliquam dolorum eos cum dicta at necessitatibus impedit, architecto in nobis labore exercitationem optio? Harum minima ex adipisci veritatis.

                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id numquam nostrum et placeat fugiat nihil debitis quasi, dolor expedita accusantium cumque aliquam, omnis sed, officiis ipsam blanditiis rerum nobis culpa.

                      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus enim repellat nesciunt ipsa esse accusamus dolores fugiat nostrum. Blanditiis nostrum voluptates esse voluptate. Velit iste in itaque a tempore ut.

                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto dignissimos quidem incidunt ducimus dolorem dolorum adipisci eum laborum saepe est id vero, tempora repellendus. Sapiente quas fuga nisi amet labore!

                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam assumenda veritatis repellat laudantium hic, architecto non enim dicta modi minus. Commodi ab corporis quaerat iste, nostrum quisquam reprehenderit tenetur eius!

                      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex magnam, quis ipsum labore minima natus quisquam nisi nobis facilis vitae quidem cupiditate debitis tenetur rem voluptas similique inventore a aliquam!

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates dignissimos maiores enim vel commodi error voluptas ipsam voluptate, quae non, eveniet quo quas necessitatibus consequatur ducimus assumenda eaque nesciunt et?

                      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti iure eos, alias nisi ut ipsam. Vero, aliquid temporibus consequuntur consectetur, ipsa eius beatae officia magnam obcaecati iste nam repudiandae quo.

                      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum possimus ex pariatur magnam animi, doloribus iusto. Saepe minima, cumque vel nulla optio nobis neque ad dolorum doloremque. Consequuntur, aperiam perspiciatis!

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt dolorem vitae repudiandae ipsam alias omnis autem in maiores, a harum facere sapiente quo minus at nihil accusamus nobis similique aspernatur?

                      Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus repudiandae nobis ipsam quis et iure voluptates esse dignissimos praesentium! Eius, placeat. Cupiditate aperiam aliquam, fuga ad quidem ab temporibus modi?

                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum assumenda itaque quia dolore veniam deleniti doloremque officia molestiae possimus est ratione minus corrupti aspernatur magni, totam voluptatem maiores, incidunt quas.
                      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusamus molestiae sit sunt maiores necessitatibus cumque nihil, aliquid rem enim esse blanditiis laboriosam harum amet veritatis corrupti autem. Consequatur, cumque quaerat?

                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis massa imperdiet, bibendum lacus in, convallis lorem. Etiam fringilla ultrices commodo. Vestibulum at laoreet orci. Ut pulvinar pellentesque est. Pellentesque fringilla orci eget magna aliquet laoreet. Sed risus tellus, tempus eget accumsan at, varius ac magna. Sed lobortis nibh non porta volutpat. Quisque pretium lectus quis metus pellentesque feugiat. Maecenas leo sapien, auctor vitae metus vitae, pharetra consectetur urna. Pellentesque congue turpis eu metus mollis, in placerat nulla aliquam. Donec sed purus in sem tempor venenatis quis et nibh. Mauris finibus varius risus, non congue quam. Donec iaculis elit eu elit cursus, et hendrerit risus consequat. Praesent eget consectetur risus, eu gravida nibh. Sed vel diam orci.

                      Ut maximus nibh vel ipsum maximus, in finibus ex porttitor. Nullam convallis interdum tellus nec molestie. Phasellus semper tincidunt ultricies. Nullam venenatis ligula vitae tortor egestas interdum. Sed consequat nibh eget mi euismod, id vulputate metus sodales. Nam in convallis orci, ut pellentesque lorem. Fusce non vulputate massa. Aliquam porttitor elit id dignissim laoreet. Sed magna mauris, dictum quis leo ut, interdum placerat tellus. Morbi ut tempus nunc. Duis maximus et lectus eu maximus. Aliquam feugiat ante et iaculis ornare.

                      Proin ornare ipsum felis. Aenean commodo est non purus molestie, hendrerit dignissim justo consectetur. Morbi a leo tristique, imperdiet orci et, lobortis nisl. Integer sodales felis vel neque egestas, id elementum ex aliquet. Quisque tincidunt, nisi rutrum dapibus volutpat, felis libero maximus leo, scelerisque imperdiet purus metus sit amet ipsum. Ut imperdiet est ex, ut cursus tortor vehicula vitae. Donec consectetur ante ac diam mattis congue. Duis malesuada vulputate mattis. Curabitur vulputate nisl auctor sapien consectetur accumsan. Morbi sodales orci ut augue volutpat, eget aliquam tellus malesuada.

                      Sed dictum finibus justo, a consequat enim elementum viverra. Proin varius lacus id nunc ultrices scelerisque. Proin vitae urna facilisis, rutrum ipsum nec, vulputate odio. Ut pellentesque eros urna, ac malesuada turpis rutrum sed. Etiam imperdiet sem maximus arcu tincidunt, at hendrerit dolor congue. Sed tincidunt imperdiet mauris vitae porta. Nullam eget nisl et ligula vulputate blandit vitae eu elit. Nam felis metus, pharetra sit amet fringilla vel, ornare sed mi. Donec fringilla hendrerit porttitor. Quisque dictum accumsan semper. Nunc finibus sapien vitae dictum vestibulum. Vivamus ac mi sapien. Sed quis volutpat ipsum. Maecenas nec fermentum purus. Vivamus ullamcorper quis nibh vitae consectetur. Curabitur placerat dolor molestie nisl cursus, nec aliquam erat commodo.

                      Aliquam pharetra elementum sapien, ut rhoncus sem fringilla vitae. Vestibulum non sapien commodo magna porta consectetur id vitae leo. Proin id sodales nisl, vitae elementum risus. In vel ipsum fringilla, lacinia erat eu, bibendum sem. Cras et neque nisi. Donec non nibh ut erat pharetra scelerisque in non nisl. Sed tristique dapibus quam a euismod. Ut quis vulputate lacus, sed gravida mi. Aliquam vel neque vulputate, elementum elit sit amet, lacinia ipsum. Fusce at neque hendrerit, fermentum est nec, accumsan turpis. Morbi imperdiet justo ut eros sodales lacinia tempor sed sem. Sed tempor justo quam, eget pellentesque turpis dapibus ut.
                    </p>
                    <p style={styles.desc}>This incident was reported to ensure immediate inspection and corrective action by the concerned team. <a style={styles.link} href="#">See More</a></p>
                  </div>

                  <div style={styles.sec}>
                    <div style={styles.secHead}>
                      <span style={styles.chev}>∨</span>
                      <span style={styles.secTitle}>Incident Impact</span>
                      <div style={styles.secRigh}><a style={styles.link} href="#">Modify Impact</a></div>
                    </div>
                    <div style={styles.tags}>
                      <span style={styles.tlabel}>Impact Category</span>
                      <span style={styles.tag}>Operational Disruption</span>
                      <span style={styles.tlabel}>Impact Nature</span>
                      <span style={styles.tag}>Financial Loss</span>
                      <span style={styles.tlabel}>Estimated Impact Amount</span>
                      <span style={styles.tag}>PKR 150,000</span>
                      <span style={styles.tlabel}>Remediation Cost</span>
                      <span style={styles.tag}>Info Missing</span>
                    </div>
                  </div>

                  <div style={styles.sec}>
                    <div style={styles.typeRow}>
                      <span style={styles.chev}>›</span>
                      <span style={styles.typeLbl}>Incident Type</span>
                      <div style={styles.typeChip}>
                        Outside event (vendor/regulator) <a style={styles.lin} href="#">Edit Description</a>
                      </div>
                      <div style={{ ...styles.typeChip, marginLeft: '2px' }}>
                        System/IT (application issue) <a style={styles.lin} href="#">Edit Description</a>
                      </div>
                      <span style={styles.addLink}>Add Type</span>
                    </div>
                  </div>

                  <div style={styles.sec}>
                    <div style={{ ...styles.secHead, marginBottom: 0 }}>
                      <span style={styles.chev}>›</span>
                      <span style={styles.secTitle}>Corrective Actions</span>
                      <div style={styles.secRight}>
                        <span style={styles.empty}>No corrective actions created yet. <a style={styles.link} href="#">Create a corrective action</a></span>
                      </div>
                    </div>
                  </div>

                  <div style={{ ...styles.sec, borderBottom: 'none' }}>
                    <div style={styles.actHead}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={styles.chev}>›</span>
                        <span style={styles.secTitle}>Activity</span>
                      </div>
                      <div style={styles.empty}>No activities yet. Start by creating, updating, or completing actions above.</div>
                      <button style={styles.highlights}>Highlights ▾</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div style={styles.tabPanel}>
                <div style={{ padding: '20px' }}>
                  <div style={styles.sec}>
                    <div style={styles.secHead}>
                      <span style={styles.chev}>∨</span>
                      <span style={styles.secTitle}>Escalations</span>
                    </div>
                    <p style={styles.desc}>
                      No escalations created yet.
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis massa imperdiet, bibendum lacus in, convallis lorem. Etiam fringilla ultrices commodo. Vestibulum at laoreet orci. Ut pulvinar pellentesque est. Pellentesque fringilla orci eget magna aliquet laoreet. Sed risus tellus, tempus eget accumsan at, varius ac magna. Sed lobortis nibh non porta volutpat. Quisque pretium lectus quis metus pellentesque feugiat. Maecenas leo sapien, auctor vitae metus vitae, pharetra consectetur urna. Pellentesque congue turpis eu metus mollis, in placerat nulla aliquam. Donec sed purus in sem tempor venenatis quis et nibh. Mauris finibus varius risus, non congue quam. Donec iaculis elit eu elit cursus, et hendrerit risus consequat. Praesent eget consectetur risus, eu gravida nibh. Sed vel diam orci.

                      Ut maximus nibh vel ipsum maximus, in finibus ex porttitor. Nullam convallis interdum tellus nec molestie. Phasellus semper tincidunt ultricies. Nullam venenatis ligula vitae tortor egestas interdum. Sed consequat nibh eget mi euismod, id vulputate metus sodales. Nam in convallis orci, ut pellentesque lorem. Fusce non vulputate massa. Aliquam porttitor elit id dignissim laoreet. Sed magna mauris, dictum quis leo ut, interdum placerat tellus. Morbi ut tempus nunc. Duis maximus et lectus eu maximus. Aliquam feugiat ante et iaculis ornare.

                      Proin ornare ipsum felis. Aenean commodo est non purus molestie, hendrerit dignissim justo consectetur. Morbi a leo tristique, imperdiet orci et, lobortis nisl. Integer sodales felis vel neque egestas, id elementum ex aliquet. Quisque tincidunt, nisi rutrum dapibus volutpat, felis libero maximus leo, scelerisque imperdiet purus metus sit amet ipsum. Ut imperdiet est ex, ut cursus tortor vehicula vitae. Donec consectetur ante ac diam mattis congue. Duis malesuada vulputate mattis. Curabitur vulputate nisl auctor sapien consectetur accumsan. Morbi sodales orci ut augue volutpat, eget aliquam tellus malesuada.

                      Sed dictum finibus justo, a consequat enim elementum viverra. Proin varius lacus id nunc ultrices scelerisque. Proin vitae urna facilisis, rutrum ipsum nec, vulputate odio. Ut pellentesque eros urna, ac malesuada turpis rutrum sed. Etiam imperdiet sem maximus arcu tincidunt, at hendrerit dolor congue. Sed tincidunt imperdiet mauris vitae porta. Nullam eget nisl et ligula vulputate blandit vitae eu elit. Nam felis metus, pharetra sit amet fringilla vel, ornare sed mi. Donec fringilla hendrerit porttitor. Quisque dictum accumsan semper. Nunc finibus sapien vitae dictum vestibulum. Vivamus ac mi sapien. Sed quis volutpat ipsum. Maecenas nec fermentum purus. Vivamus ullamcorper quis nibh vitae consectetur. Curabitur placerat dolor molestie nisl cursus, nec aliquam erat commodo.

                      Aliquam pharetra elementum sapien, ut rhoncus sem fringilla vitae. Vestibulum non sapien commodo magna porta consectetur id vitae leo. Proin id sodales nisl, vitae elementum risus. In vel ipsum fringilla, lacinia erat eu, bibendum sem. Cras et neque nisi. Donec non nibh ut erat pharetra scelerisque in non nisl. Sed tristique dapibus quam a euismod. Ut quis vulputate lacus, sed gravida mi. Aliquam vel neque vulputate, elementum elit sit amet, lacinia ipsum. Fusce at neque hendrerit, fermentum est nec, accumsan turpis. Morbi imperdiet justo ut eros sodales lacinia tempor sed sem. Sed tempor justo quam, eget pellentesque turpis dapibus ut.
                    </p>
                  </div>

                  <div style={styles.sec}>
                    <div style={styles.secHead}>
                      <span style={styles.chev}>∨</span>
                      <span style={styles.secTitle}>Follow-Up</span>
                    </div>
                    <p style={styles.desc}>
                      Follow-up tasks related to this incident will appear here.
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis massa imperdiet, bibendum lacus in, convallis lorem. Etiam fringilla ultrices commodo. Vestibulum at laoreet orci. Ut pulvinar pellentesque est. Pellentesque fringilla orci eget magna aliquet laoreet. Sed risus tellus, tempus eget accumsan at, varius ac magna. Sed lobortis nibh non porta volutpat. Quisque pretium lectus quis metus pellentesque feugiat. Maecenas leo sapien, auctor vitae metus vitae, pharetra consectetur urna. Pellentesque congue turpis eu metus mollis, in placerat nulla aliquam. Donec sed purus in sem tempor venenatis quis et nibh. Mauris finibus varius risus, non congue quam. Donec iaculis elit eu elit cursus, et hendrerit risus consequat. Praesent eget consectetur risus, eu gravida nibh. Sed vel diam orci.

                      Ut maximus nibh vel ipsum maximus, in finibus ex porttitor. Nullam convallis interdum tellus nec molestie. Phasellus semper tincidunt ultricies. Nullam venenatis ligula vitae tortor egestas interdum. Sed consequat nibh eget mi euismod, id vulputate metus sodales. Nam in convallis orci, ut pellentesque lorem. Fusce non vulputate massa. Aliquam porttitor elit id dignissim laoreet. Sed magna mauris, dictum quis leo ut, interdum placerat tellus. Morbi ut tempus nunc. Duis maximus et lectus eu maximus. Aliquam feugiat ante et iaculis ornare.

                      Proin ornare ipsum felis. Aenean commodo est non purus molestie, hendrerit dignissim justo consectetur. Morbi a leo tristique, imperdiet orci et, lobortis nisl. Integer sodales felis vel neque egestas, id elementum ex aliquet. Quisque tincidunt, nisi rutrum dapibus volutpat, felis libero maximus leo, scelerisque imperdiet purus metus sit amet ipsum. Ut imperdiet est ex, ut cursus tortor vehicula vitae. Donec consectetur ante ac diam mattis congue. Duis malesuada vulputate mattis. Curabitur vulputate nisl auctor sapien consectetur accumsan. Morbi sodales orci ut augue volutpat, eget aliquam tellus malesuada.

                      Sed dictum finibus justo, a consequat enim elementum viverra. Proin varius lacus id nunc ultrices scelerisque. Proin vitae urna facilisis, rutrum ipsum nec, vulputate odio. Ut pellentesque eros urna, ac malesuada turpis rutrum sed. Etiam imperdiet sem maximus arcu tincidunt, at hendrerit dolor congue. Sed tincidunt imperdiet mauris vitae porta. Nullam eget nisl et ligula vulputate blandit vitae eu elit. Nam felis metus, pharetra sit amet fringilla vel, ornare sed mi. Donec fringilla hendrerit porttitor. Quisque dictum accumsan semper. Nunc finibus sapien vitae dictum vestibulum. Vivamus ac mi sapien. Sed quis volutpat ipsum. Maecenas nec fermentum purus. Vivamus ullamcorper quis nibh vitae consectetur. Curabitur placerat dolor molestie nisl cursus, nec aliquam erat commodo.

                      Aliquam pharetra elementum sapien, ut rhoncus sem fringilla vitae. Vestibulum non sapien commodo magna porta consectetur id vitae leo. Proin id sodales nisl, vitae elementum risus. In vel ipsum fringilla, lacinia erat eu, bibendum sem. Cras et neque nisi. Donec non nibh ut erat pharetra scelerisque in non nisl. Sed tristique dapibus quam a euismod. Ut quis vulputate lacus, sed gravida mi. Aliquam vel neque vulputate, elementum elit sit amet, lacinia ipsum. Fusce at neque hendrerit, fermentum est nec, accumsan turpis. Morbi imperdiet justo ut eros sodales lacinia tempor sed sem. Sed tempor justo quam, eget pellentesque turpis dapibus ut.

                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis massa imperdiet, bibendum lacus in, convallis lorem. Etiam fringilla ultrices commodo. Vestibulum at laoreet orci. Ut pulvinar pellentesque est. Pellentesque fringilla orci eget magna aliquet laoreet. Sed risus tellus, tempus eget accumsan at, varius ac magna. Sed lobortis nibh non porta volutpat. Quisque pretium lectus quis metus pellentesque feugiat. Maecenas leo sapien, auctor vitae metus vitae, pharetra consectetur urna. Pellentesque congue turpis eu metus mollis, in placerat nulla aliquam. Donec sed purus in sem tempor venenatis quis et nibh. Mauris finibus varius risus, non congue quam. Donec iaculis elit eu elit cursus, et hendrerit risus consequat. Praesent eget consectetur risus, eu gravida nibh. Sed vel diam orci.

                      Ut maximus nibh vel ipsum maximus, in finibus ex porttitor. Nullam convallis interdum tellus nec molestie. Phasellus semper tincidunt ultricies. Nullam venenatis ligula vitae tortor egestas interdum. Sed consequat nibh eget mi euismod, id vulputate metus sodales. Nam in convallis orci, ut pellentesque lorem. Fusce non vulputate massa. Aliquam porttitor elit id dignissim laoreet. Sed magna mauris, dictum quis leo ut, interdum placerat tellus. Morbi ut tempus nunc. Duis maximus et lectus eu maximus. Aliquam feugiat ante et iaculis ornare.

                      Proin ornare ipsum felis. Aenean commodo est non purus molestie, hendrerit dignissim justo consectetur. Morbi a leo tristique, imperdiet orci et, lobortis nisl. Integer sodales felis vel neque egestas, id elementum ex aliquet. Quisque tincidunt, nisi rutrum dapibus volutpat, felis libero maximus leo, scelerisque imperdiet purus metus sit amet ipsum. Ut imperdiet est ex, ut cursus tortor vehicula vitae. Donec consectetur ante ac diam mattis congue. Duis malesuada vulputate mattis. Curabitur vulputate nisl auctor sapien consectetur accumsan. Morbi sodales orci ut augue volutpat, eget aliquam tellus malesuada.

                      Sed dictum finibus justo, a consequat enim elementum viverra. Proin varius lacus id nunc ultrices scelerisque. Proin vitae urna facilisis, rutrum ipsum nec, vulputate odio. Ut pellentesque eros urna, ac malesuada turpis rutrum sed. Etiam imperdiet sem maximus arcu tincidunt, at hendrerit dolor congue. Sed tincidunt imperdiet mauris vitae porta. Nullam eget nisl et ligula vulputate blandit vitae eu elit. Nam felis metus, pharetra sit amet fringilla vel, ornare sed mi. Donec fringilla hendrerit porttitor. Quisque dictum accumsan semper. Nunc finibus sapien vitae dictum vestibulum. Vivamus ac mi sapien. Sed quis volutpat ipsum. Maecenas nec fermentum purus. Vivamus ullamcorper quis nibh vitae consectetur. Curabitur placerat dolor molestie nisl cursus, nec aliquam erat commodo.

                      Aliquam pharetra elementum sapien, ut rhoncus sem fringilla vitae. Vestibulum non sapien commodo magna porta consectetur id vitae leo. Proin id sodales nisl, vitae elementum risus. In vel ipsum fringilla, lacinia erat eu, bibendum sem. Cras et neque nisi. Donec non nibh ut erat pharetra scelerisque in non nisl. Sed tristique dapibus quam a euismod. Ut quis vulputate lacus, sed gravida mi. Aliquam vel neque vulputate, elementum elit sit amet, lacinia ipsum. Fusce at neque hendrerit, fermentum est nec, accumsan turpis. Morbi imperdiet justo ut eros sodales lacinia tempor sed sem. Sed tempor justo quam, eget pellentesque turpis dapibus ut.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            id="propertiesDrawer"
            style={{
              ...styles.rightPanel,
              ...(isPropertiesOpen ? styles.rightPanelOpen : {})
            }}
            aria-hidden={!isPropertiesOpen}
          >
            <div style={styles.rpHeader}>
              <div style={styles.rpHeaderTitle}>
                <span style={styles.gridI}>⊞</span>
                <span>Properties</span>
              </div>
              <button
                style={styles.drawerClose}
                onClick={() => setIsPropertiesOpen(false)}
                aria-label="Close properties"
              >
                ×
              </button>
            </div>

            <div id="propertyDetails" style={styles.propertyDetails}>
              <div style={styles.rpSec}>
                <div style={styles.rpSecHead}>
                  <div style={styles.rpSecTitle}>
                    <span style={styles.chev}>∨</span>
                    Incident Rating
                  </div>
                  <span style={styles.links}>Save</span>
                </div>
                <div style={styles.propRow}>
                  <span style={styles.propLabel}>Priority</span>
                  <span style={{ ...styles.badge, ...styles.badgeLow }}>Low ▾</span>
                </div>
                <div style={styles.propRow}>
                  <span style={styles.propLabel}>Impact</span>
                  <span style={{ ...styles.badge, ...styles.badgeHigh }}>High ▾</span>
                </div>
                <div style={styles.propRow}>
                  <span style={styles.propLabel}>Urgency</span>
                  <span style={{ ...styles.badge, ...styles.badgeMed }}>Medium ▾</span>
                </div>
              </div>

              <div style={styles.rpSec}>
                <div style={styles.rpSecHead}>
                  <div style={styles.rpSecTitle}><span style={styles.chev}>∨</span> Assignment</div>
                  <span style={styles.links}>Assign</span>
                </div>
                <span style={styles.noOne}>No one assigned</span>
              </div>

              <div style={styles.rpSec}>
                <div style={styles.rpSecHead}>
                  <div style={styles.rpSecTitle}><span style={styles.chev}>∨</span> Details</div>
                </div>
                <div style={styles.detRow}>
                  <span style={styles.detLabel}>Reported on</span>
                  <span style={styles.detVal}>53 Days ago · 14 Jan 2026 · 06:34 AM</span>
                </div>
                <div style={styles.detRow}>
                  <span style={styles.detLabel}>Incident Date</span>
                  <span style={styles.detVal}>14 Dec 2025 · 04:05 PM</span>
                </div>
                <div style={styles.detRow}>
                  <span style={styles.detLabel}>Location</span>
                  <span style={styles.detVal}>Main Office - Basement Level 2</span>
                </div>
                <div style={styles.detRow}>
                  <span style={styles.detLabel}>Incident Type</span>
                  <span style={styles.detVal}>System/IT (application issue), Outside event (vendor/regulator)</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>Attachment</div>
                <div style={styles.attachRow}>
                  <span style={styles.attachLink}>📎 incident-photo-1.jpg</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={styles.attachSize}>2.4 MB</span>
                    <span style={styles.dl}>⬇</span>
                  </div>
                </div>
                <div style={styles.attachRow}>
                  <span style={styles.attachLink}>📎 floor-plan.pdf</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={styles.attachSize}>1.8 MB</span>
                    <span style={styles.dl}>⬇</span>
                  </div>
                </div>
                <div style={{ ...styles.repRow, marginTop: '8px' }}>
                  <span style={styles.detLabel}>Reporter</span>
                  <div style={styles.repName}>
                    <div style={styles.repAv}>AM</div>
                    Anumta Munir
                  </div>
                </div>
                <div style={styles.detRow}>
                  <span style={styles.detLabel}>People Involved</span>
                  <span style={styles.detVal}>Sarah Johnson, Mike Chen</span>
                </div>
              </div>

              <div style={styles.rpSec}>
                <div style={{ fontSize: '12.5px', fontWeight: '600', marginBottom: '10px' }}>Immediate Actions Taken</div>
                <ul style={styles.actList}>
                  <li>Upon identification of the incident, immediate steps were taken to contain potential impact and preserve relevant information.</li>
                  <li>Access to the affected system and/or data was restricted where applicable to prevent further unauthorized activity or data exposure.</li>
                  <li>Any automated processes, transactions, or workflows associated with the incident were paused to avoid additional financial or operational impact.</li>
                </ul>
              </div>

              <div style={{ ...styles.rpSec, borderBottom: 'none' }}>
                <div style={styles.rpSecHead}>
                  <div style={styles.rpSecTitle}><span style={styles.chev}>▼</span> Linked Incidents</div>
                  <span style={styles.links}>Add</span>
                </div>
                <span style={styles.noLink}>No linked incident</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  body: {
    fontFamily: "'Inter', sans-serif",
    background: '#f4f5f7',
    fontSize: '14px',
    color: '#1a1a2e',
    display: 'flex',
    minHeight: '100vh',
    height: '100dvh',
    overflow: 'hidden',
    width: '100%',
  },
  sidebar: {
    width: '44px',
    background: 'rgb(252, 245, 247)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '12px 0',
    gap: '4px',
    flexShrink: 0,
    overflowX: 'hidden',
    overflowY: 'auto',
  },
  sIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#8a8d9a',
    cursor: 'pointer',
    fontSize: '20px',
  },
  active: {
    background: '#2e2f38',
    color: '#fff',
  },
  spacer: {
    flex: 1,
    fontSize: '19px',
  },
  avatarSm: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#5c6bc0',
    color: '#fff',
    fontSize: '11px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  topbar: {
    backgroundColor: 'rgb(252, 245, 247)',
    borderBottom: '1px solid #e0e0e0',
    padding: '0 16px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    gap: '6px',
    fontSize: '14px',
    color: '#555',
  },
  fire: {
    color: '#ea4335',
  },
  sep: {
    color: '#bbb',
  },
  inc: {
    color: 'black',
    fontWeight: 600,
  },
  copy: {
    color: '#aaa',
    fontSize: '13px',
    cursor: 'pointer',
  },
  topbarRight: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexShrink: 0,
  },
  bell: {
    fontSize: '16px',
    cursor: 'pointer',
    color: 'black',
  },
  avatarTop: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#7c4dff',
    color: '#fff',
    fontSize: '12px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentArea: {
    display: 'flex',
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  leftPanel: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    background: '#ffffff',
  },
  tabsRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    borderBottom: '1px solid #e0e0e0',
    padding: '0 16px',
    gap: '8px',
    flexShrink: 0,
  },
  tab: {
    padding: '10px 14px',
    fontSize: '14px',
    color: '#555',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    marginBottom: '-1px',
    whiteSpace: 'nowrap',
  },
  tabActive: {
    color: '#1a73e8',
    borderBottomColor: '#1a73e8',
    fontWeight: 500,
  },
  tabsSpacer: {
    flex: 1,
  },
  tabsActions: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'nowrap',
    gap: '6px',
    padding: '7px 0',
    overflowX: 'auto',
    overflowY: 'hidden',
    WebkitOverflowScrolling: 'touch',
  },
  downloadBtn: {
    padding: '5px 12px',
    borderRadius: '5px',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    border: '1px solid #e0e0e0',
    background: '#ffffff',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  },
  shareBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '5px',
    fontSize: '13px',
    color: '#555',
    cursor: 'pointer',
    background: '#ffffff',
  },
  statusPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 10px',
    border: '1px solid #e0e0e0',
    borderRadius: '5px',
    fontSize: '13px',
    color: '#555',
    cursor: 'pointer',
    background: '#ffffff',
  },
  sdot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#f9ab00',
    flexShrink: 0,
  },
  sSep: {
    color: '#ccc',
    margin: '0 2px',
  },
  sTriage: {
    color: '#555',
    fontWeight: 500,
  },
  sCaret: {
    color: '#aaa',
    fontSize: '11px',
  },
  tabPanel: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  leftScroll: {
    flex: 1,
    overflowY: 'auto',
    overflowX: 'hidden',
    minHeight: 0,
  },
  banner: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    border: '1px solid rgb(230, 230, 255)',
    padding: '8px 20px',
    background: 'rgb(244, 244, 252)',
    borderRadius: '10px',
    marginTop: '9px',
    marginLeft: 'auto',
    marginRight: 'auto',
    width: 'calc(100% - 20px)',
  },
  bannerInfo: {
    color: 'black',
    fontSize: '15px',
    flexShrink: 0,
    display: 'inline-block',
    transform: 'rotate(180deg)',
  },
  bannerText: {
    fontSize: '13.5px',
    color: '#555',
    flex: 1,
    minWidth: 0,
  },
  bannerActions: {
    display: 'flex',
    flexWrap: 'nowrap',
    gap: '6px',
    marginLeft: 'auto',
    overflowX: 'auto',
    overflowY: 'hidden',
    WebkitOverflowScrolling: 'touch',
  },
  btn: {
    padding: '5px 12px',
    borderRadius: '5px',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    border: '1px solid transparent',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  },
  btnPrimary: {
    background: '#1a73e8',
    color: '#fff',
    borderColor: '#1a73e8',
  },
  btnOutline: {
    background: '#ffffff',
    color: '#1a73e8',
    borderColor: '#e0e0e0',
  },
  propertiesToggle: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 14px',
    border: '1px solid #e0e0e0',
    borderRadius: '999px',
    background: '#ffffff',
    color: '#1a1a2e',
    boxShadow: '0 8px 24px rgba(26, 26, 46, 0.08)',
    cursor: 'pointer',
  },
  gridI: {
    color: '#888',
    fontSize: '14px',
  },
  secs: {
    borderBottom: '1px solid #e0e0e0',
    padding: '12px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    marginTop: '9px',
    marginLeft: '10px',
    marginRight: '10px',
  },
  secHead: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '8px',
  },
  chev: {
    color: '#888',
    fontSize: '12px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  secTitle: {
    fontSize: '14px',
    fontWeight: 600,
  },
  repAt: {
    fontSize: '12.5px',
    color: '#888',
    marginLeft: 'auto',
  },
  desc: {
    fontSize: '13.5px',
    color: '#555',
    lineHeight: 1.65,
    marginBottom: '8px',
    overflowWrap: 'anywhere',
  },
  link: {
    color: '#1a73e8',
    cursor: 'pointer',
    fontSize: '13px',
    textDecoration: 'underline',
  },
  sec: {
    borderBottom: '1px solid #e0e0e0',
    padding: '12px 16px',
  },
  secRigh: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginLeft: 'auto',
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    alignItems: 'center',
  },
  tlabel: {
    fontSize: '12.5px',
    color: '#888',
  },
  tag: {
    padding: '2px 8px',
    borderRadius: '3px',
    border: '1px solid #d0d0d0',
    background: '#f0f0f0',
    fontSize: '12.5px',
    color: '#555',
    fontWeight: 500,
  },
  typeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap',
  },
  typeLbl: {
    fontSize: '13.5px',
    fontWeight: 600,
    marginRight: '2px',
  },
  typeChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '3px 10px',
    borderRadius: '4px',
    border: '1px solid #e0e0e0',
    background: '#f0f0f0',
    fontSize: '13px',
    color: '#555',
    maxWidth: '100%',
    overflowWrap: 'anywhere',
  },
  lin: {
    color: '#1a73e8',
    textDecoration: 'none',
  },
  addLink: {
    color: '#1a73e8',
    fontSize: '13px',
    cursor: 'pointer',
    marginLeft: 'auto',
    textDecoration: 'underline',
  },
  secRight: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: '1 1 260px',
    minWidth: 0,
  },
  empty: {
    fontSize: '13px',
    color: '#888',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    minWidth: 0,
    overflowWrap: 'anywhere',
  },
  actHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '6px',
  },
  highlights: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '13px',
    color: '#555',
    cursor: 'pointer',
    padding: '3px 8px',
    border: '1px solid #e0e0e0',
    borderRadius: '5px',
    background: '#ffffff',
  },
  rightPanel: {
    position: 'relative',
    width: 0,
    minWidth: 0,
    flex: '0 0 0',
    background: '#ffffff',
    borderLeft: '0 solid #e0e0e0',
    boxShadow: 'none',
    opacity: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    transition: 'width 0.28s ease, flex-basis 0.28s ease, opacity 0.18s ease, border-left-width 0.28s ease, box-shadow 0.28s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  rightPanelOpen: {
    width: '340px',
    minWidth: '340px',
    flexBasis: '340px',
    borderLeftWidth: '1px',
    boxShadow: '-12px 0 32px rgba(26, 26, 46, 0.12)',
    opacity: 1,
    pointerEvents: 'auto',
  },
  rpHeader: {
    background: '#f4f4f4',
    padding: '15px 16px',
    fontSize: '15px',
    fontWeight: 700,
    borderBottom: '1px solid #ddd',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  rpHeaderTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  drawerClose: {
    border: 0,
    background: 'transparent',
    color: '#555',
    fontSize: '22px',
    lineHeight: 1,
    cursor: 'pointer',
  },
  propertyDetails: {
    padding: '10px 0 0',
    overflowY: 'auto',
    overflowX: 'hidden',
    flex: 1,
  },
  rpSec: {
    borderBottom: '1px solid #e0e0e0',
    padding: '12px 16px',
  },
  rpSecHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '10px',
    cursor: 'pointer',
  },
  rpSecTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '14px',
    fontWeight: 600,
  },
  links: {
    color: '#1a73e8',
  },
  propRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
    gap: '8px',
    minWidth: 0,
  },
  propLabel: {
    fontSize: '13px',
    color: '#888',
    minWidth: '60px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '2px 10px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: 500,
  },
  badgeLow: {
    background: '#e6f4ea',
    color: '#34a853',
  },
  badgeHigh: {
    background: '#fce8e6',
    color: '#ea4335',
  },
  badgeMed: {
    background: '#fef7e0',
    color: '#e65100',
  },
  noOne: {
    fontSize: '13px',
    color: '#888',
    fontStyle: 'italic',
  },
  detRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: '8px',
    gap: '8px',
  },
  detLabel: {
    fontSize: '13px',
    color: '#888',
    minWidth: '90px',
    flexShrink: 0,
  },
  detVal: {
    fontSize: '13px',
    color: '#1a1a2e',
    textAlign: 'right',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },
  attachRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '6px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    padding: '8px 12px',
    backgroundColor: '#ffffff',
  },
  attachLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    color: '#1a73e8',
    fontSize: '13px',
    cursor: 'pointer',
    textDecoration: 'underline',
    minWidth: 0,
    overflowWrap: 'anywhere',
  },
  attachSize: {
    color: '#888',
    fontSize: '12px',
  },
  dl: {
    color: '#888',
    fontSize: '14px',
    cursor: 'pointer',
  },
  repRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '8px',
  },
  repName: {
    fontSize: '13px',
    color: '#1a1a2e',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    minWidth: 0,
    overflowWrap: 'anywhere',
  },
  repAv: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    background: '#4db6ac',
    color: '#fff',
    fontSize: '10px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '5px',
  },
  actList: {
    listStyle: 'disc',
    paddingLeft: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  noLink: {
    fontSize: '13px',
    color: '#888',
    fontStyle: 'italic',
  },
};

export default IncidentOverview;