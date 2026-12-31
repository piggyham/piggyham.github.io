// Bilingual content. Each pair is [Chinese, English].
const demos = [
 ['sync','arm','OpenArm 双臂机器人 · 仿真与现实同步','OpenArm · Sim-to-real synchronization'],
 ['dexterous_hand','hand','灵巧手 · 实时遥操作','Dexterous hand · Teleoperation'],
 ['openpi_deploy','arm','OpenArm · π0.5 实机部署','OpenArm · Running π0.5 on hardware']
];
const media = {
 sync:['实机同步','Hardware sync'], openarm_demo:['平台演示','Platform'], openarm_sim:['仿真控制台','Simulator'],
 openarm_relay:['纸杯接力','Cup relay'],p3_success:['双臂交接','Handover'],p45_friction:['纯摩擦实验','Friction test'],
 digital_twin:['数字孪生','Digital twin'],openpi_deploy:['实机部署','On hardware'],pi05_deploy:['策略回放','Policy replay'],
 dexterous_hand:['灵巧手遥操作','Teleoperation'],scripted_data:['专家数据','Expert data'],rollout_success:['成功案例','Rollout'],
 chess:['自动对弈','Game demo'],drone_flight:['试飞','Flight test'],drone_build:['飞行记录','Flight footage'],fc_sim:['飞控仿真','SITL'],
 face_door:['门锁','Door lock'],gesture:['手势交互','Gestures'],fire_alarm:['火灾报警','Alarm'],
 laser_write:['激光书写','Writing'],paper_plane:['固定翼试飞','Test flight'],power_debug:['硬件调试','Bench test']
};
const categories=[['全部','All'],['机器人','Robotics'],['飞行控制','Flight control'],['嵌入式','Embedded']];
const projects=[
 {id:'arm',cat:1,title:['OpenArm 双臂协作','OpenArm bimanual manipulation'],year:'2026',cover:'openpi_deploy',
  summary:['搭建双臂仿真控制台，将纸杯接力策略从 MuJoCo 迁移到实机。','A paper-cup handover task, from a MuJoCo simulator to a physical pair of arms.'],
  tags:['MuJoCo','OpenArm','π0.5'],vids:['openpi_deploy','sync','openarm_relay','p45_friction','openarm_sim','digital_twin','openarm_demo','scripted_data','pi05_deploy','p3_success','rollout_success'],
  points:[['在网页端控制关节、回放轨迹，并接入外部命令驱动真实双臂。','Built a web console for joint control, trajectory replay and external commands to the physical arms.'],
  ['采集脚本专家演示，接入 openpi，并记录策略执行的成功与失败案例。','Captured scripted demonstrations, integrated openpi and reviewed successful and failed rollouts.']],
  repos:['openarm_sim','openarm-control']},
 {id:'hand',cat:1,title:['灵巧手遥操作与仿真迁移','Dexterous hand teleoperation'],year:'2026',
  summary:['把人手动作映射到灵巧手，验证硬件控制与仿真手的动作同步。','Mapping hand movements to a robotic hand and checking motion in simulation and on hardware.'],
  tags:['Sim2Real','Teleoperation','VLA'],vids:['dexterous_hand'],
  points:[['完成灵巧手拼装、驱动控制和遥操作测试。视频展示手指屈伸时，实物与仿真模型如何响应。','Assembled and controlled the robotic hand. The video shows the hardware and simulated fingers responding to motion.'],
  ['研究如何利用数字孪生与世界模型，将仿真中的操作策略迁移到实机。','Exploring how digital twins and world models can transfer manipulation policies to real hands.']]},
 {id:'chess',cat:1,also:3,year:'2024',title:['视觉下棋机器人','Vision-guided board game robot'],
  summary:['用相机识别棋局，计算下一步落子位置，再由机械臂完成取放。','A camera reads the board, a search algorithm selects the next move and a robot places the piece.'],
  tags:['OpenCV','STM32','Qt5'],vids:['chess'],repos:['NUEDC_2024e'],
  points:[['担任 TI 杯电子设计竞赛队长，获省一等奖，晋级国赛。','Led the team to a provincial first prize and qualification for the national electronics design contest.'],
  ['负责棋盘识别、Minimax 决策与 Qt 界面，完成机械臂逆运动学求解、电路搭建和结构件设计。','Implemented board recognition, minimax search, the Qt interface and inverse kinematics. Built the circuit and designed the mechanical parts.']]},
 {id:'flight',cat:2,year:'2024 – 2025',title:['无人机视觉与飞行控制','UAV vision and flight control'],
  summary:['主持国家级大学生创新项目，完成飞控仿真、原型机组装与试飞。','Led a national undergraduate project covering simulation, prototype assembly and flight testing.'],
  tags:['ArduPilot','SITL','Python'],vids:['drone_flight','fc_sim','drone_build'],
  points:[['基于 ArduPilot 开展飞行控制开发，在 Mission Planner 中进行软件在环验证。','Developed flight control software with ArduPilot and tested it in Mission Planner using software-in-the-loop simulation.'],
  ['独立完成原型机组装、参数整定和实机试飞，项目于 2025 年 6 月结题。','Assembled and tuned the aircraft and conducted test flights. The project concluded in June 2025.']]},
 {id:'homebot',cat:3,title:['智能家居系统','Smart home prototype'],summary:['独立开发人脸门锁、火灾报警与手势交互模块。','A face-activated door, fire alert system and gesture controls in one prototype.'],
  tags:['Raspberry Pi','STM32'],vids:['gesture','face_door','fire_alarm'],points:[['树莓派处理图像与语音，STM32 读取传感器并控制执行机构。检测到火焰时触发声光报警和邮件通知。','A Raspberry Pi handles vision and speech while the STM32 reads sensors and drives actuators. Fire detection triggers a local alarm and an email.']]},
 {id:'laser',cat:3,title:['激光写字云台','Laser writing gimbal'],summary:['控制两轴电机，让激光沿字符轮廓连续书写。','Two motors steer a laser along character contours.'],tags:['STM32','Motion control'],vids:['laser_write'],points:[['上位机生成字符轨迹，控制器实时协调两轴电机运动，完成文字与图案书写。','The host generates paths for characters and images. The controller coordinates both motors in real time.']]},
 {id:'power',cat:3,year:'2024',title:['双向 Buck 电压变换系统','Bidirectional Buck converter'],summary:['设计交流降压电路，完成硬件调试与控制系统仿真。','Designed and tested an AC step-down circuit and simulated its control system.'],tags:['STM32','Multisim'],vids:['power_debug'],points:[['完成主电路、隔离驱动与电压电流采样电路设计，并使用 Multisim 验证控制方案。','Designed the power stage, isolated drivers and measurement circuits. Verified the controller in Multisim.']]},
 {id:'plane',cat:2,title:['遥控纸飞机','Radio-controlled paper plane'],summary:['为纸飞机加装动力和遥控系统，完成户外试飞。','Retrofitted a paper airframe with propulsion and radio control for outdoor flight.'],tags:['RC','Fixed wing'],vids:['paper_plane'],points:[['布置电机、舵面与接收系统，调整配重，在户外验证操控表现。','Installed the motor, control surfaces and receiver, adjusted the balance and flew the prototype outdoors.']]}
];
const repos=[
 ['openarm_sim','Python','OpenArm 双臂纸杯接力仿真、专家数据采集与策略评测。','MuJoCo cup relay, scripted data collection and policy evaluation.'],
 ['openarm-control','Python','OpenArm 双臂机器人的实机控制代码。','Controller software for a physical pair of OpenArm robots.'],
 ['NUEDC_2024e','OpenCV','棋盘识别、博弈决策与机械臂串口控制。','Board recognition, game search and serial control of a robot arm.'],
 ['BlinkWord','Electron','桌面划词翻译与间隔复习，支持跨设备同步。','Desktop translation and spaced repetition with cross-device sync.'],
 ['thu_timetable','HarmonyOS','导入清华研究生课表，用桌面卡片查看下一节课。','Tsinghua graduate timetable and home screen widgets.'],
 ['LOCAL_MONITOR','FastAPI','查看机器人 CAN、ROS 2 状态及数据延迟。','Local monitor for CAN, ROS 2 and robot data latency.'],
 ['auto_waterer','STM32','彩屏交互、多路传感与自动浇水系统。','Automatic irrigation with sensor inputs and a color display.']
];
const papers=[
 ['核工程 VR 仿真平台','Nuclear engineering in VR','挑战杯全国特等奖。使用 Unity3D 与 SteamVR 搭建核电站场景并参与交互开发。','Challenge Cup grand prize. Built the scene and contributed to interactions in Unity3D and SteamVR.'],
 ['轨道角动量无线通信','OAM wireless communication','本科毕业设计。搭建双信道通信仿真系统，在 FPGA 上开展模块化部署。','Undergraduate thesis on a two-channel system, simulated in Simulink and implemented in FPGA modules.'],
 ['板凳龙轨迹规划','Bench dragon trajectory planning','全国大学生数学建模竞赛全国二等奖。担任队长，负责数学建模、运动仿真与碰撞检测。','National second prize in mathematical modeling. Led the team and modeled motion and collisions in Python.'],
 ['Fast-SCNN 语义分割','Fast-SCNN reproduction','在 Cityscapes 上复现语义分割网络，获得 58.0% mIoU。','Reproduced Fast-SCNN with 58.0% mIoU on Cityscapes.'],
 ['卫星故障诊断','Satellite fault diagnosis','使用 MATLAB 与 Simulink 建立驱动器模型，研究深度学习故障诊断。','Modeled actuators in MATLAB and Simulink to study deep learning for fault diagnosis.'],
 ['智能农业系统','Automated agriculture','独立设计 PCB，集成传感器采集、自动补光、灌溉与供电管理。','Designed a PCB with sensor inputs, lighting, irrigation and power management.']
];
const honors=[
 ['挑战杯课外学术科技作品竞赛','Challenge Cup','全国特等奖','National grand prize'],
 ['全国大学生数学建模竞赛','Mathematical Modeling Contest','全国二等奖','National second prize'],
 ['TI 杯大学生电子设计竞赛','TI Electronics Design Contest','省一等奖','Provincial first prize'],
 ['国家奖学金','National Scholarship','本科阶段','Undergraduate'],
 ['江苏省大学生工程创新大赛','Jiangsu Engineering Innovation Contest','特等奖','Grand prize'],
 ['民用无人机驾驶员执照','Civil UAV pilot license','CAAC','CAAC'],
 ['全国大学生高等数学竞赛','College Mathematics Competition','一等奖','First prize'],
 ['全国大学生物理竞赛','College Physics Competition','二等奖','Second prize'],
 ['美国大学生数学建模竞赛','Mathematical Contest in Modeling','H 奖','Honorable Mention'],
 ['江苏省优秀大学生留学奖学金','Jiangsu Overseas Study Scholarship','江苏省','Jiangsu'],
 ['国家励志奖学金','National Encouragement Scholarship','本科阶段','Undergraduate'],
 ['三好学生标兵','Outstanding Student','前 0.5%','Top 0.5%'],
 ['优秀学生一等奖学金','Academic Excellence Scholarship','连续三年','Three years'],
 ['无锡同步杯电路焊接大赛','Circuit Soldering Contest','一等奖','First prize'],
 ['优秀团干','Outstanding Youth League Officer','连续两年','Two years'],
 ['游泳救生员','Lifeguard','国家五级','Level 5'],
 ['普通话水平测试','Mandarin proficiency','一级乙等','Level 1-B'],
 ['江苏省大学生高等数学竞赛','Jiangsu Mathematics Contest','二等奖','Second prize']
];
const skills=[
 ['编程与开发','Programming','C / C++、Python、MATLAB、Lua、Qt','C / C++, Python, MATLAB, Lua, Qt'],
 ['机器人与仿真','Robotics','ROS、MuJoCo、ArduPilot、Simulink、Unity3D','ROS, MuJoCo, ArduPilot, Simulink, Unity3D'],
 ['嵌入式与硬件','Embedded systems','STM32、树莓派、PCB 设计、焊接与调试','STM32, Raspberry Pi, PCB design, soldering and testing'],
 ['视觉与学习','Computer vision','PyTorch、OpenCV、YOLO、语义分割、模型微调','PyTorch, OpenCV, YOLO, segmentation and fine-tuning'],
 ['校园经历','Campus activities','班长、班导、校书法协会副社长、搏击社宣传部长、学业辅导中心教员，志愿服务超过 200 小时。','Class representative and mentor, calligraphy society vice president, martial arts club publicity lead and academic tutor. Over 200 volunteer hours.']
];
