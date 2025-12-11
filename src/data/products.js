// src/data/products.js
const products = [
  { id: "p1",  name: "Back Raked Mechanical Screens",       price: 5,    categoryId: "1", img: require("../assets/prod1.webp"),title:"Back Raked Mechanical Screens",  desc: `Back raked mechanical screens are the equipments which are used to solve the problems with regard to filtering, separation and screening of heavy and big size solid materials and they are generally preferred in domestic and industrial wastewater treatment plants. This type of screens are designed with clear openings and large tooth rakes to have a good capture efficiency, remove heavy problem-causing debris and protect the following equipments. The number of rakes varies according to the solid amount present in wastewater.

Sismat Uluslararası Back Raked Mechanical Screens are mainly made up of frame, screen bars, rakes, chain, drive unit. They are mounted to the channel at an angle because inclination allows them to handle more debris.` ,featTit:"FEATURES AND BENEFITS OF SISMAT ULUSLARARASI BACK RAKED MECHANICAL SCREENS",featDes:`High waste capture capacity
Less maintenance requirement
Suitable for use in narrow channels
Easy installation and operation
Automatic cleaning mechanism by time or level sensors`,appTit:"APPLICATIONS", appDesc:`Water treatment plants
Domestic wastewater treatment plants
Industrial wastewater treatment plants
Food industries
Slaughterhouses
Paper mills
Tanneries
Fish industries, etc.
Pumping stations
Water intake structures
Hydropower plants
Power stations`},
  { id: "p2",  name: "Circular gates",      price: 10,   categoryId: "1", img: require("../assets/prod2.webp"),  desc: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of “de Finibus Bonorum et Malorum” (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem I" },
  { id: "p3",  name: "Externally Fed Rotary Drum Screens",    price: 45,   categoryId: "2", img: require("../assets/prod3.webp"),  desc: "Externally fed rotary screen systems are considerably fine screens mounted to the pipeline, which are operated on the basis that the floating solid substances contained in the wastewater are kept outside the screen. They are drum screens used for the separation of wastes from domestic treatment plants, but also different kinds of process wastes from industrial wastewater treatment plants.There are two types of screens used in externally fed rotary drum screens as “perforated plates” and “wedge wires”. Perforated plates provide a high capture rate of materials bigger than the perforation size. On the other hand, wedge wires minimizes risk of clogging and maximizes permeability ratio with the V-shaped profile.",featTit:"FEATURES AND BENEFITS OF SISMAT ULUSLARARASI EXTERNALLY FED ROTARY DRUM SCREENS" ,featDes:`No odor and water splash problem due to completely covered system
Automatic operation in high efficiency
Low energy consumption
Easy clean-up and minimum maintenance
Wide range of capacity
Compact design`},
  { id: "p4",  name: "Fast and slow tippers",     price: 55,   categoryId: "2", img: require("../assets/prod4.webp"),  desc: "*It uses electric gate agitator typeECAl(SM) for flocculation.It consists of an electric motor, gearbox, lantern, shaft, and portal heater—usually of wood. Within the fluid mass, the impeller ensures the absenceof any vortex and turbulence and at the same time, uniformly distributesthe kinetic or fluid energy, ensuring perfect mixing of the coagulation reaction agentwith water and facilitating the formation of sludge flocks that settle easily.The function of the impeller is to absorb the axial load of the agitator and ensure its longlife. For gear drive bearing. Remarkable flexibility of use,temporary simplicity and permanent operation make this agitator suitable for manyapplications. Standard construction in carbon steel upon request impellerThe shaft can be made of stainless steel or with special protectionStrengths:– Geometry with faster rotation such as increased herd formation.– Operating without the formation of vortexes or turbulence.– Absence of any vibrations and ensuring operation at the appropriate load absorption lengthsystem.– Minimum energy consumption." },
  { id: "p5",  name: "Internally Fed Drum Screens",           price: 8,    categoryId: "3", img: require("../assets/prod5.webp"),  desc:`` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes: `Robust proven design
Waste recovery with high efficiency
Automatic cleaning mechanism
Economical option for fine screening
Simple installation and start-up
Easy maintenance and service
Low investment and operation cost
Low energy consumption`,appTit:"APPLICATIONS" , appDesc: `Water treatment plants
Municipal wastewater treatment plants
Industrial wastewater treatment plants
Leather industry
Food industry
Textile industry
Paper mills
Plastics recycling industry, etc.`},
  { id: "p6",  name: "Sparkling 1.5L",           price: 14,   categoryId: "3", img: require("../assets/prod6.webp"),  desc:`` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Robust proven design
Waste recovery with high efficiency
Automatic cleaning mechanism
Economical option for fine screening
Simple installation and start-up
Easy maintenance and service
Low investment and operation cost
Low energy consumption` ,appTit:`APPLICATIONS` , appDesc:`Water treatment plants
Municipal wastewater treatment plants
Industrial wastewater treatment plants
Leather industry
Food industry
Textile industry
Paper mills
Plastics recycling industry, etc.` },
  { id: "p7",  name: "Mechanical Arc Screens",            price: 6,    categoryId: "4", img: require("../assets/prod7.webp"),   desc:`Mechanical arc screens are a type of curved screens which are used as both fine or coarse screens specifically developed for small and medium-sized sewage treatment plants and water intake structures. They have automatically cleaning system consisting of one or more revolving rake assemblies. In general, they are preferred for low level channels due to their basic mechanisms.

Mechanical arc screens are mainly composed of frame, screening media, cleaning system (rake or brush), drive unit, counter wiper and discharge chute. Screening media can be manufactured as screen bars or perforated plates.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Self-cleaning
Automatically controlled
Easy for maintenance
No moving part under water level
Low power requirement
Cost effective operation and maintenance` ,appTit:`APPLICATIONS` , appDesc:`Wastewater treatment plants
Leather industry
Food industry
Paper mills
Meat and poultry industry
Intake structures` },
  { id: "p8",  name: "Multi-rake Mechanical Screens",            price: 12,   categoryId: "4", img: require("../assets/prod8.webp"),   desc:`Multi-rake mechanical screens are commonly used as both fine and coarse screens in all kind of medium and large-sized water and wastewater treatment plants and pumping stations. Multiple chain-mounted rakes clean a single, stationary bar screen and help to reduce the time which takes to clean the bar screen. Therefore, they provide high waste discharge capacity in a short cycle time. Additionally, these types of screens are mostly preferred equipment because of their economical mechanism and proper operation system even in deep channels.

Sismat Uluslararası Multi-Rake Mechanical Screens mainly consist of frame, rakes, screen media, chain, sprockets, counter wiper and discharge chute. They are angularly mounted to channels.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Feasible for deep channels
Available for high flowrates
High waste discharge capacity
Automatic cleaning mechanism activated by time or level sensors
Easy-to-mount
Low investment and operation cost
Low maintenance cost
Compact design` ,appTit:`APPLICATIONS` , appDesc:`Water treatment plants
Domestic and industrial wastewater treatment plants
Intake structures
Pumping stations` },

  { id: "p9",  name: "Penstocks & Adjustable Weirs",     price: 7,    categoryId: "1", img: require("../assets/prod9.webp"),   desc:`Ecai is a well-known penstock supplier, manufacturing high quality, high performance water control gates for all industries as standard designs or tailor made to meet specific site requirements. Our penstocks accommodate client requirements, site specifications, environmental conditions and operational preferences. Penstocks are water control gates or structures that control flow. Penstocks also known as Sluice gates, Slide gates or Stop gates are designed for flow regulation, diversion, level control or isolation and are a flow control and isolation valve for fluids associated with water, waste water, sewage treatment plants, power generation, irrigation schemes and process plants.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`` ,appTit:`` , appDesc:`` },
  { id: "p10", name: "Quick flip",     price: 40,   categoryId: "2", img: require("../assets/prod10.webp"),  desc:`*Electric stirrer type is used
ECAI (FM) for mixing processing in
many water treatment processes: neutralization, neutralization, pH correction,
rapid mixing, sludge conditioning, mixing, etc. It consists of an electric motor,
gearbox, lantern and inclined blade propeller.
Onitstopend

The shaft coil
is suitably connected to the gear box while the lower end is provided with
two flat blades at an angle of 45 degrees. The length of the shaft depends on the depth of the tank
where the agitator is installed and its dimensions are appropriately determined according to
its diameter to avoid any vibration. The standard construction is
ncarbonsteel.
On request stainless steel or with special protection can be used

Strengths:

– Possibility of use for several applications.
– Absence of vibrations and long operation guaranteed by proper load
absorption system.

– Minimum energy consumption` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`` ,appTit: ``, appDesc: ``},
  { id: "p11", name: "Rectangular gates",         price: 6,    categoryId: "3", img: require("../assets/prod11.webp"),  desc:`` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`` ,appTit:`` , appDesc:`` },
  { id: "p12", name: "Rotary Disc Screens",      price: 30,   categoryId: "4", img: require("../assets/prod12.webp"),  desc:`Rotary disc screens are used in physical treatment units of wastewater treatment plants to remove suspended solid materials (e.g. textile fibers, paper fibers, plastic parts, etc.) present in wastewater by using mechanical methods. They are considerably preferred equipment which is used to prevent some possible clogging and failures in the other units of treatment plants. On the other hand, they are the ideal screen systems for the protection of heat exchangers used in heat recovery systems. This type of screens can be operated with precipitation and flocculation systems and it allows that phosphorus amount present in wastewater is reduced to very low levels. Thus, eutrophication of water and excessive growth of algae is prevented.

Rotary disc screens consist of water distribution weir, disc screens, water spray system to clean the screen surface and waste collection chamber. They are designed as enclosed to prevent odor and water splash problems. The capacity and cleaning capability of the equipment is proportional to the number of disc pairs. Disc pairs are covered with stainless sieve wires.

In case of power failure or overflow conditions, wastewater flows through a bypass line of the screen. In this way, rotating disc screen is prevented from being damaged.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`High filtration efficiency
Reduction of suspended solids, COD, BOD, phosphorus
By-pass line in case of overflow conditions
Self-cleaning system and no need for external wash water
Compact design
Continuously operation
Easy installation and maintenance` ,appTit:`APPLICATIONS` , appDesc:`Textile industry
Paper mills
Food industry
Slaughterhouses
Plastic recovery plants
Wood industry` },
  { id: "p13", name: "Static Screens", price: 2500, categoryId: "5", img: require("../assets/prod13.webp"), desc:`Static screens are fine screens which are used to remove non-settleable solid materials present in wastewater such as fibers. They are placed at the primary treatment part of the treatment plants to prevent some possible damages on the following units. In this type of screen, clogging problem is minimized because of the V-shaped stainless steel bars used as screening media.

There is no any mechanical component on their body. Because of that reason, static screens treat wastewater without using electrical energy Therefore, they are economical compared to rotating disc screen or drum screen equipments.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes: `No electrical energy need
Robust proven design
Available for continuous usage because of difficult-to-clog structure
Simple installation
No noise problem during operation
Easy operation and maintenance
Variety of sizes and materials available
Custom designed for each site
Simple and efficient design
Cost efficient`,appTit:`APPLICATIONS` , appDesc:`Textile industry
Paper mills
Slaughterhouses
Food industry
Recycling wastewater treatment plants` },
  { id: "p14", name: "Office Pack 12x0.5L",     price: 55,   categoryId: "6", img: require("../assets/prod14.webp"),  desc:`Stop LogsThe aluminium and steel stop logs are designed for open channel installation in treatment plants, irrigation, hydraulic works and hydro-electric power plants and are an easy and economical way to control flow in a channel. They are used in situations where temporary or infrequent isolation of a channel is necessary, or to control water levels. The slide is formed by several logs that fit on top of each other in the frame. By adding or removing logs, the user controls the flow in a channel. Ecai can design and manufacture Stop Logs also in large dimensions and for higher service conditions while maintaining a low leakage rate.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Ease of operation
Wide range of material applications and sizes
Mechanically fixed renewable seals
Low Maintenance
Lower installation costs using expanding safety bolts
Single / Multi piece manufacturing suitable for manual/mechanized lifting arrangement.
Interchangeable log design
Custom built to customer requirements` ,appTit:`` , appDesc:``},
  { id: "p15", name: "Telescopic Valve",     price: 120,  categoryId: "7", img: require("../assets/prod16.webp"),  desc:`Telescopic Valves are used in tanks, lagoons and treatment plants for drawing surface water from one holding area to another or for regulating fluid levels between tanks. Their unique design uses a siphon to move the water. In treatment facilities, one specific use of it is to control the level of effluent in settling basins. Also called Decanting Valves or Sludge Draw-off Valves, the assembly consists of a drain tube which can slip up and down inside a stationary vertical pipe. Unlike opening a gate, they will not disturb sediments on the bottom of the tank. Through a lifting device, the tube is raised and lowered to maintain the desired level within the chamber.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Quick and exact adjustment of the water level
Maintenance free
Quick and easy to mount
Possibility of adjustment by means of simple hand wheel, manual gear box or electrical actuator
High adjustment sensitivity
Diameters up to Ø 1000 mm` ,appTit:`` , appDesc: ``},
  { id: "p16", name: "Travelling Band Screens",   price: 99,   categoryId: "8", img: require("../assets/prod17.webp"),  desc:`Today the scarcity of fresh water resources leads to an ever increasing number of projects which focus on obtaining drinking water as well as water for other uses through the treatment of seawater. Parallel to this development there is an increase in the use of traveling band screens which represent the most suitable alternatives for the water intake structures required in such high flow projects. Traveling band screens are typically installed in an intake screening system downstream from the trash rakes or coarse bar screens and upstream of the circulating water pumps. They protect the downstream components in the water intake system.

As Sismat Uluslararası, we have vast experience and expertise of many years in sea water treatment applications in terms of production techniques with duplex stainless steel, the use of plastic derivative (non-metallic) materials and cathodic protection practices.` , featTit:`FEATURES AND BENEFITS OF SISMAT ULUSLARARASI INTERNALLY FED ROTARY DRUM SCREENS`  ,featDes:`Heavy duty, durable design
Individually engineered to minimize the capital cost of the intake
Framed design reducing civil work and installation costs
Low maintenance costs
High screening efficiency
Efficient debris removal
Protects downstream components
No debris carry over` ,appTit:`APPLICATIONS` , appDesc:`Desalination plants
Water intakes for nuclear, thermal and power plants
Cooling water intakes
Refineries
Water treatment plants
Wastewater treatment plants
Iron and steel factories
Sugar factories
Other industries requiring screened process water` }
];

export default products;
