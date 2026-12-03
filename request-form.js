// Made by page_data.js from the form script. Do not edit by hand.
var FORM = {
 "title": "Request a mechanism design",
 "intro": "Tell us what your mechanism must do, whether it is for a machine, a product, a robot, something worn, or a sculpture. Mechanismo designs it, checks it in simulation, and sends you the design with drawings and a report. Results are simulated, not built. We reply by email, often with a few questions first.\n\nMost answers are picks from a list. If you are not sure, pick \"Not sure\", or skip a question that does not apply, and we will ask.",
 "confirmation": "Thank you. Your request has arrived, and we will reply by email, often with a few questions first. Results are simulated, not built.",
 "questions": [
  {
   "key": "purpose",
   "page": "job",
   "type": "radio",
   "title": "What is it for?",
   "req": false,
   "choices": [
    "A machine that makes or handles things",
    "A product or device",
    "A robot, drone or vehicle",
    "Something worn",
    "Art or a one-off piece",
    "Research or teaching"
   ],
   "other": true
  },
  {
   "key": "desc",
   "page": "job",
   "type": "para",
   "title": "In a sentence or two, what should the mechanism do?",
   "help": "As you would tell a friend: what moves, from where to where, and what happens on the way.",
   "req": true
  },
  {
   "key": "kind",
   "page": "job",
   "type": "radio",
   "title": "What should the moving part do?",
   "req": true,
   "choices": [
    "Move to a place and stop (carry, push, press, clamp, fold out)",
    "Turn (index a table, rock back and forth, change speed)",
    "Follow a path or trace a shape (draw, cut, sweep, step)",
    "Several motions working together (a line of stations, linked joints)",
    "Not sure"
   ]
  },
  {
   "key": "move_kind",
   "page": "move_q",
   "type": "radio",
   "title": "Which is closest?",
   "req": true,
   "choices": [
    "Carry something from one place to another",
    "Go out and back along a straight line (push, press, punch, lift)",
    "Close on something and hold it (clamp, grip)",
    "Swing out and back through an angle (a flap, a lever, folding legs)",
    "Something else"
   ]
  },
  {
   "key": "turn_kind",
   "page": "turn_q",
   "type": "radio",
   "title": "Which is closest to how it turns?",
   "req": true,
   "choices": [
    "Turn a table and stop it at set places (indexing)",
    "Rock back and forth through an angle (a wiper, a flipper)",
    "Turn all the way round at a changing speed, or stop and go",
    "Something else"
   ]
  },
  {
   "key": "several_kind",
   "page": "several_q",
   "type": "radio",
   "title": "Which is closest to how they work?",
   "req": true,
   "choices": [
    "A line of stations passing something along",
    "Several motions on one machine or device, timed together (linked joints, two arms)"
   ]
  },
  {
   "key": "c_dist",
   "page": "carry",
   "type": "num",
   "title": "How far does it carry the thing, from start to end, in mm?",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 1,
   "max": 2000
  },
  {
   "key": "c_rise",
   "page": "carry",
   "type": "num",
   "title": "How much higher is the end than the start, in mm?",
   "help": "Negative if the end is lower, 0 if they are level. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": -1000,
   "max": 1000
  },
  {
   "key": "c_lift",
   "page": "carry",
   "type": "num",
   "title": "How high must it rise above the straight path on the way, in mm?",
   "help": "0 if a straight path from start to end is fine. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 0,
   "max": 500
  },
  {
   "key": "c_turn",
   "page": "carry",
   "type": "num",
   "title": "How much does the thing turn between start and end, in degrees?",
   "help": "0 if it keeps its angle. Counter-clockwise is positive, seen from the front.",
   "req": true,
   "min": -180,
   "max": 180
  },
  {
   "key": "c_tol",
   "page": "carry",
   "type": "list",
   "title": "How close to the start and end positions must it arrive?",
   "req": true,
   "choices": [
    "±0.1 mm",
    "±0.2 mm",
    "±0.3 mm",
    "±0.5 mm",
    "±1 mm",
    "±2 mm",
    "±3 mm",
    "Not sure (±1 mm is used)"
   ]
  },
  {
   "key": "c_atol",
   "page": "carry",
   "type": "list",
   "title": "How closely must it keep its angle at the start and end?",
   "req": true,
   "choices": [
    "±0.5°",
    "±1°",
    "±2°",
    "±3°",
    "±5°",
    "Doesn't matter (±5° is used)"
   ]
  },
  {
   "key": "c_holds",
   "page": "carry",
   "type": "grid",
   "title": "Must it stand still anywhere, and for how long?",
   "help": "For example, held still halfway while something is done to it, or while a gripper closes at the start.",
   "req": true,
   "choices": [
    "No",
    "A twelfth of each cycle",
    "A sixth",
    "A quarter",
    "A third"
   ],
   "rows": [
    "At the start",
    "Halfway",
    "At the end"
   ]
  },
  {
   "key": "c_drift",
   "page": "carry",
   "type": "list",
   "title": "While it stands still, how far may it drift?",
   "help": "Skip if it never stands still.",
   "req": false,
   "choices": [
    "±0.1 mm",
    "±0.25 mm",
    "±0.5 mm",
    "±1 mm",
    "±3 mm",
    "Not sure (±0.5 mm is used)"
   ]
  },
  {
   "key": "c_force",
   "page": "carry",
   "type": "num",
   "title": "While it stands still, does it push on anything? How hard, in newtons?",
   "help": "0 if not. 1 kg pressing down is about 10 N.",
   "req": true,
   "min": 0,
   "max": 5000
  },
  {
   "key": "c_fdir",
   "page": "carry",
   "type": "radio",
   "title": "Which way does it push?",
   "help": "Skip if it does not push.",
   "req": false,
   "choices": [
    "Down",
    "Up",
    "Toward the end",
    "Back toward the start"
   ]
  },
  {
   "key": "c_mass",
   "page": "carry",
   "type": "num",
   "title": "What does the thing it carries weigh, in grams?",
   "req": true,
   "min": 1,
   "max": 20000
  },
  {
   "key": "c_tool",
   "page": "carry",
   "type": "num",
   "title": "What rides on the moving end all the time (a gripper, a holder), in grams?",
   "help": "0 if nothing.",
   "req": true,
   "min": 0,
   "max": 20000
  },
  {
   "key": "c_held",
   "page": "carry",
   "type": "radio",
   "title": "How is the thing held while it moves?",
   "req": true,
   "choices": [
    "Held firmly",
    "It rests loose on the moving end",
    "Not sure"
   ]
  },
  {
   "key": "c_arrive",
   "page": "carry",
   "type": "radio",
   "title": "How must it arrive?",
   "req": true,
   "choices": [
    "Gently (it is fragile, or must not bounce)",
    "No special care"
   ]
  },
  {
   "key": "p_stroke",
   "page": "press",
   "type": "num",
   "title": "How far does the moving part travel out, in mm?",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 0.5,
   "max": 500
  },
  {
   "key": "p_dir",
   "page": "press",
   "type": "radio",
   "title": "Which way does it move outward?",
   "req": true,
   "choices": [
    "Straight down",
    "Straight up",
    "Sideways, level",
    "At a slant (say how much in \"Anything else\")"
   ]
  },
  {
   "key": "p_hold_end",
   "page": "press",
   "type": "list",
   "title": "How long must it stay at the far end?",
   "req": true,
   "choices": [
    "No",
    "A twelfth of each cycle",
    "A sixth",
    "A quarter",
    "A third"
   ]
  },
  {
   "key": "p_hold_start",
   "page": "press",
   "type": "list",
   "title": "How long must it wait at the start?",
   "req": true,
   "choices": [
    "No",
    "A twelfth of each cycle",
    "A sixth",
    "A quarter",
    "A third"
   ]
  },
  {
   "key": "p_force",
   "page": "press",
   "type": "num",
   "title": "How hard does it push at the far end, in newtons?",
   "help": "0 if it only touches. For a clamp, its clamping force. 1 kg pressing is about 10 N.",
   "req": true,
   "min": 0,
   "max": 5000
  },
  {
   "key": "p_tol",
   "page": "press",
   "type": "list",
   "title": "How exactly must it reach the far end?",
   "req": true,
   "choices": [
    "±0.1 mm",
    "±0.2 mm",
    "±0.3 mm",
    "±0.5 mm",
    "±1 mm",
    "±2 mm",
    "±3 mm",
    "Not sure (±1 mm is used)"
   ]
  },
  {
   "key": "p_drift",
   "page": "press",
   "type": "list",
   "title": "While it stays at the far end, how far may it drift?",
   "help": "Skip if it does not stay.",
   "req": false,
   "choices": [
    "±0.1 mm",
    "±0.25 mm",
    "±0.5 mm",
    "±1 mm",
    "±3 mm",
    "Not sure (±0.5 mm is used)"
   ]
  },
  {
   "key": "p_tool",
   "page": "press",
   "type": "num",
   "title": "What does the moving part weigh, in grams?",
   "req": true,
   "min": 1,
   "max": 20000
  },
  {
   "key": "w_angle",
   "page": "swing",
   "type": "num",
   "title": "Through what angle does it swing, in degrees?",
   "req": true,
   "min": 1,
   "max": 359
  },
  {
   "key": "w_arm",
   "page": "swing",
   "type": "num",
   "title": "How far from the pivot is the point that matters (the tip, or what it moves), in mm?",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 1,
   "max": 3000
  },
  {
   "key": "w_hold_out",
   "page": "swing",
   "type": "list",
   "title": "How long must it stay swung out?",
   "req": true,
   "choices": [
    "No",
    "A twelfth of each cycle",
    "A sixth",
    "A quarter",
    "A third"
   ]
  },
  {
   "key": "w_hold_back",
   "page": "swing",
   "type": "list",
   "title": "How long must it stay at the start of its swing?",
   "req": true,
   "choices": [
    "No",
    "A twelfth of each cycle",
    "A sixth",
    "A quarter",
    "A third"
   ]
  },
  {
   "key": "w_tol",
   "page": "swing",
   "type": "list",
   "title": "How exactly must the tip reach each end of the swing?",
   "req": true,
   "choices": [
    "±0.1 mm",
    "±0.2 mm",
    "±0.3 mm",
    "±0.5 mm",
    "±1 mm",
    "±2 mm",
    "±3 mm",
    "Not sure (±1 mm is used)"
   ]
  },
  {
   "key": "w_mass",
   "page": "swing",
   "type": "num",
   "title": "What does the swinging part weigh, with anything it carries, in grams?",
   "req": true,
   "min": 0,
   "max": 200000
  },
  {
   "key": "w_force",
   "page": "swing",
   "type": "num",
   "title": "At the end of its swing, how hard does it push or hold, in newtons?",
   "help": "0 if it does not. For landing legs, the load each leg takes.",
   "req": true,
   "min": 0,
   "max": 50000
  },
  {
   "key": "h_path",
   "page": "path",
   "type": "para",
   "title": "Describe the path: its shape, where it starts and where it ends",
   "req": true
  },
  {
   "key": "h_size",
   "page": "path",
   "type": "num",
   "title": "About how big is the path, across, in mm?",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 1,
   "max": 5000
  },
  {
   "key": "h_tol",
   "page": "path",
   "type": "list",
   "title": "How closely must it follow the path?",
   "req": true,
   "choices": [
    "±0.1 mm",
    "±0.2 mm",
    "±0.3 mm",
    "±0.5 mm",
    "±1 mm",
    "±2 mm",
    "±3 mm",
    "Not sure (±1 mm is used)"
   ]
  },
  {
   "key": "h_pause",
   "page": "path",
   "type": "para",
   "title": "Where must it pause on the path, and for how long?",
   "req": false
  },
  {
   "key": "h_link",
   "page": "path",
   "type": "url",
   "title": "A link to a drawing of the path",
   "help": "A sketch, a photo or a drawing file, shared so we can open it. It helps a great deal.",
   "req": false
  },
  {
   "key": "o_motion",
   "page": "describe",
   "type": "para",
   "title": "Describe the motion: where it starts, where it goes, where it stops and for how long",
   "req": true
  },
  {
   "key": "t_stops",
   "page": "table",
   "type": "list",
   "title": "How many stops in one turn of the table?",
   "req": true,
   "choices": [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24"
   ]
  },
  {
   "key": "t_cycle",
   "page": "table",
   "type": "num",
   "title": "How long is one move and stop, in seconds?",
   "req": true,
   "min": 0.2,
   "max": 60
  },
  {
   "key": "t_dwell",
   "page": "table",
   "type": "list",
   "title": "What share of that time must the table stand still?",
   "req": true,
   "choices": [
    "A quarter",
    "A third",
    "A half",
    "Two thirds",
    "Three quarters",
    "Not sure (a half is used)"
   ]
  },
  {
   "key": "t_radius",
   "page": "table",
   "type": "num",
   "title": "How far is the thing on the table from the table's centre, in mm?",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 10,
   "max": 1000
  },
  {
   "key": "t_tol",
   "page": "table",
   "type": "list",
   "title": "How exactly must the table stop?",
   "help": "Measured at that distance from the centre.",
   "req": true,
   "choices": [
    "±0.05 mm",
    "±0.1 mm",
    "±0.25 mm",
    "±0.5 mm",
    "±1 mm"
   ]
  },
  {
   "key": "t_pin",
   "page": "table",
   "type": "radio",
   "title": "Will a pin in the frame lock the table at each stop?",
   "req": true,
   "choices": [
    "Yes",
    "No",
    "Not sure"
   ]
  },
  {
   "key": "t_turns",
   "page": "table",
   "type": "radio",
   "title": "Which way does the table turn, seen from above?",
   "req": true,
   "choices": [
    "Clockwise",
    "Counter-clockwise",
    "Either"
   ]
  },
  {
   "key": "t_diam",
   "page": "table",
   "type": "num",
   "title": "The table's diameter, in mm",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 20,
   "max": 3000
  },
  {
   "key": "t_tmass",
   "page": "table",
   "type": "num",
   "title": "The table's weight, in grams",
   "req": true,
   "min": 1,
   "max": 200000
  },
  {
   "key": "t_pmass",
   "page": "table",
   "type": "num",
   "title": "What does each thing on the table weigh, in grams?",
   "req": true,
   "min": 0,
   "max": 20000
  },
  {
   "key": "l_count",
   "page": "line",
   "type": "list",
   "title": "How many stations?",
   "req": true,
   "choices": [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12"
   ]
  },
  {
   "key": "l_what",
   "page": "line",
   "type": "para",
   "title": "What does each station do, in order?",
   "help": "One line each, for example: \"1. take the carton off the conveyor\".",
   "req": true
  },
  {
   "key": "l_shape",
   "page": "line",
   "type": "radio",
   "title": "The shape of the thing passed along",
   "req": true,
   "choices": [
    "Round",
    "Box"
   ]
  },
  {
   "key": "l_size",
   "page": "line",
   "type": "num",
   "title": "Its diameter (round) or length (box), in mm",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 1,
   "max": 2000
  },
  {
   "key": "l_width",
   "page": "line",
   "type": "num",
   "title": "A box's width, in mm",
   "help": "Skip for a round one. Millimetres. 1 inch = 25.4 mm.",
   "req": false,
   "min": 1,
   "max": 2000
  },
  {
   "key": "l_height",
   "page": "line",
   "type": "num",
   "title": "Its height, in mm",
   "help": "Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 1,
   "max": 2000
  },
  {
   "key": "l_mass",
   "page": "line",
   "type": "num",
   "title": "Its weight, in grams",
   "req": true,
   "min": 1,
   "max": 20000
  },
  {
   "key": "l_rate",
   "page": "line",
   "type": "num",
   "title": "How many a minute?",
   "req": true,
   "min": 1,
   "max": 600
  },
  {
   "key": "d_when",
   "page": "drive",
   "type": "radio",
   "title": "How often does it move?",
   "req": true,
   "choices": [
    "Continuously, many times a minute",
    "Now and then, on command"
   ]
  },
  {
   "key": "d_rate",
   "page": "drive",
   "type": "num",
   "title": "If continuously: how many times a minute?",
   "help": "One time is one full move and return. 60 a minute is one a second. Skip if it moves on command.",
   "req": false,
   "min": 1,
   "max": 600
  },
  {
   "key": "d_move",
   "page": "drive",
   "type": "num",
   "title": "If on command: how long may one move take, in seconds?",
   "help": "Skip if it moves continuously.",
   "req": false,
   "min": 0.05,
   "max": 600
  },
  {
   "key": "d_how",
   "page": "drive",
   "type": "radio",
   "title": "What will drive it?",
   "req": true,
   "choices": [
    "An electric motor: please choose one",
    "I have a motor already",
    "A hand crank or lever",
    "A person's own movement (it is worn, or pushed by hand)",
    "A shaft on an existing machine",
    "Not sure"
   ]
  },
  {
   "key": "d_torque",
   "page": "drive",
   "type": "num",
   "title": "If you know it: the largest torque the drive can give at the mechanism's input shaft, in N m",
   "help": "Skip if you do not know.",
   "req": false,
   "min": 0.001,
   "max": 1000
  },
  {
   "key": "d_dir",
   "page": "drive",
   "type": "radio",
   "title": "Must the input shaft turn one way, seen from the front?",
   "req": true,
   "choices": [
    "Either",
    "Clockwise",
    "Counter-clockwise"
   ]
  },
  {
   "key": "s_mount",
   "page": "space",
   "type": "radio",
   "title": "What will it be mounted on?",
   "req": true,
   "choices": [
    "One upright plate or wall",
    "A flat table top or floor (it moves level)",
    "A corner where two surfaces meet (a wall and a floor, or two walls)",
    "A corner where three surfaces meet (inside a box)",
    "Something that moves or is worn (a drone, a vehicle, a body)",
    "Not decided"
   ]
  },
  {
   "key": "s_face",
   "page": "space",
   "type": "radio",
   "title": "In a corner: which surface does it move flat against?",
   "help": "Skip if it is not in a corner.",
   "req": false,
   "choices": [
    "The upright one",
    "The flat one (a floor or table)",
    "Neither: it moves at a slant to them",
    "Not sure"
   ]
  },
  {
   "key": "s_edges",
   "page": "space",
   "type": "check",
   "title": "In a corner: which edges of that surface meet the other surfaces?",
   "help": "Skip if it is not in a corner.",
   "req": false,
   "choices": [
    "Bottom",
    "Top",
    "Left",
    "Right"
   ]
  },
  {
   "key": "s_w",
   "page": "space",
   "type": "num",
   "title": "The mounting surface's width, in mm",
   "help": "0 if there is no limit. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 0,
   "max": 5000
  },
  {
   "key": "s_h",
   "page": "space",
   "type": "num",
   "title": "The mounting surface's height, in mm",
   "help": "0 if there is no limit. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": 0,
   "max": 5000
  },
  {
   "key": "s_x",
   "page": "space",
   "type": "num",
   "title": "How far is the start of the motion from that surface's left edge, in mm?",
   "help": "Negative if it is beyond the left edge. 0 if there is no limit. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": -5000,
   "max": 5000
  },
  {
   "key": "s_y",
   "page": "space",
   "type": "num",
   "title": "How far is the start of the motion above that surface's bottom edge, in mm?",
   "help": "Negative if it is below the surface. 0 if there is no limit. Millimetres. 1 inch = 25.4 mm.",
   "req": true,
   "min": -5000,
   "max": 5000
  },
  {
   "key": "s_path",
   "page": "space",
   "type": "radio",
   "title": "Does the thing it moves travel in front of the mounting surface, or across it?",
   "req": true,
   "choices": [
    "In front of it, with only an arm reaching over (like a conveyor in front of a wall)",
    "Across it, in the mechanism's own plane",
    "Doesn't apply",
    "Not sure"
   ]
  },
  {
   "key": "s_keep",
   "page": "space",
   "type": "para",
   "title": "Is there anything the mechanism must keep clear of (a motor, a conveyor, hands, a body)? Where?",
   "req": false
  },
  {
   "key": "m_how",
   "page": "making",
   "type": "radio",
   "title": "How will the parts be made?",
   "req": true,
   "choices": [
    "3D printed",
    "Laser or waterjet cut",
    "CNC machined",
    "Not sure"
   ]
  },
  {
   "key": "m_qty",
   "page": "making",
   "type": "radio",
   "title": "How many will you build?",
   "req": true,
   "choices": [
    "One",
    "2 to 10",
    "11 to 100",
    "More than 100"
   ]
  },
  {
   "key": "x_link",
   "page": "more",
   "type": "url",
   "title": "A link to a sketch, photo or video",
   "help": "Google Drive, Dropbox or similar, shared so we can open it.",
   "req": false
  },
  {
   "key": "x_most",
   "page": "more",
   "type": "check",
   "title": "What matters most?",
   "req": false,
   "choices": [
    "Small",
    "Light",
    "Low cost",
    "Quiet",
    "Fast",
    "Simple to build",
    "Accurate"
   ]
  },
  {
   "key": "x_else",
   "page": "more",
   "type": "para",
   "title": "Anything else we should know?",
   "req": false
  },
  {
   "key": "you_name",
   "page": "you",
   "type": "text",
   "title": "Your name",
   "req": true
  },
  {
   "key": "you_email",
   "page": "you",
   "type": "email",
   "title": "Your email, for our reply",
   "req": true
  },
  {
   "key": "you_company",
   "page": "you",
   "type": "text",
   "title": "Company or project",
   "req": false
  },
  {
   "key": "you_ok",
   "page": "you",
   "type": "check",
   "title": "Before you send",
   "req": true,
   "choices": [
    "I understand that Mechanismo designs and checks mechanisms in simulation: results are simulated, not built. Mechanismo may email me about this request."
   ]
  }
 ],
 "pages": [
  {
   "key": "job",
   "title": "",
   "help": ""
  },
  {
   "key": "move_q",
   "title": "Move to a place and stop",
   "help": ""
  },
  {
   "key": "turn_q",
   "title": "Turn",
   "help": ""
  },
  {
   "key": "several_q",
   "title": "Several motions working together",
   "help": ""
  },
  {
   "key": "carry",
   "title": "Carry something",
   "help": "Where it goes, how exactly, and what it weighs."
  },
  {
   "key": "press",
   "title": "Out and back",
   "help": "How far it goes, how long it stays, and how hard it pushes. For a clamp or grip, the moving part is the jaw."
  },
  {
   "key": "swing",
   "title": "Swing",
   "help": "How far it swings, how long it stays, and what it moves."
  },
  {
   "key": "path",
   "title": "A path or a shape",
   "help": "The path in your own words; a drawing helps most."
  },
  {
   "key": "describe",
   "title": "Describe it",
   "help": "In your own words. A sketch link at the end helps."
  },
  {
   "key": "table",
   "title": "Turn a table and stop it",
   "help": "The stops, the timing, and the table itself."
  },
  {
   "key": "line",
   "title": "A line of stations",
   "help": "The outline of the line. We will ask about the details (nests, grippers, spacing) by email."
  },
  {
   "key": "drive",
   "title": "Timing and drive",
   "help": "Skip any question that does not apply."
  },
  {
   "key": "space",
   "title": "Space",
   "help": "Where it will be mounted. If you can, give a link to a sketch at the end."
  },
  {
   "key": "making",
   "title": "Making it",
   "help": ""
  },
  {
   "key": "more",
   "title": "Anything else",
   "help": ""
  },
  {
   "key": "you",
   "title": "About you",
   "help": "We use your details only to reply about this request. They are kept in our private records and deleted if you ask."
  }
 ],
 "routes": {
  "kind": [
   [
    "Move to a place and stop (carry, push, press, clamp, fold out)",
    "move_q"
   ],
   [
    "Turn (index a table, rock back and forth, change speed)",
    "turn_q"
   ],
   [
    "Follow a path or trace a shape (draw, cut, sweep, step)",
    "path"
   ],
   [
    "Several motions working together (a line of stations, linked joints)",
    "several_q"
   ],
   [
    "Not sure",
    "describe"
   ]
  ],
  "move_kind": [
   [
    "Carry something from one place to another",
    "carry"
   ],
   [
    "Go out and back along a straight line (push, press, punch, lift)",
    "press"
   ],
   [
    "Close on something and hold it (clamp, grip)",
    "press"
   ],
   [
    "Swing out and back through an angle (a flap, a lever, folding legs)",
    "swing"
   ],
   [
    "Something else",
    "describe"
   ]
  ],
  "turn_kind": [
   [
    "Turn a table and stop it at set places (indexing)",
    "table"
   ],
   [
    "Rock back and forth through an angle (a wiper, a flipper)",
    "swing"
   ],
   [
    "Turn all the way round at a changing speed, or stop and go",
    "describe"
   ],
   [
    "Something else",
    "describe"
   ]
  ],
  "several_kind": [
   [
    "A line of stations passing something along",
    "line"
   ],
   [
    "Several motions on one machine or device, timed together (linked joints, two arms)",
    "describe"
   ]
  ]
 },
 "after": {
  "carry": "drive",
  "press": "drive",
  "swing": "drive",
  "path": "drive",
  "describe": "drive",
  "table": "making",
  "line": "making"
 }
};
