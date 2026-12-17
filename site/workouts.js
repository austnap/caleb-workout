/* Caleb's 6 workout days, done in this order (Day 1 → Day 6, then back to Day 1).
   Each exercise:
     o = the options. One option means a fixed exercise. Several options (from a "/" in the plan)
         means "pick one", and Caleb taps the one he did.
     s = sets, r = reps per set. r can be a number, or text like "15 min" or "30 sec":
         anything in sec or min gets a built-in countdown timer.
     c = optional note shown under the name.
   TODO: sets x reps marked "3 x 10" are placeholders until Austin sends the real numbers. */
window.WORKOUTS = [
  {id:"d1", name:"Chest & Back", ex:[
    {o:["Incline press"], s:3, r:10},
    {o:["Chest flies"], s:3, r:10},
    {o:["Decline chest machine"], s:3, r:10},
    {o:["Bench press","Dumbbell press"], s:3, r:10},
    {o:["Seated rows"], s:3, r:10},
    {o:["Lat pulldown"], s:3, r:10},
    {o:["Standing cable fly"], s:3, r:10},
    {o:["Single-arm rows"], s:3, r:10, c:"Reps are per arm."}
  ]},
  {id:"d2", name:"Arms", ex:[
    {o:["Skull crushers","Overhead cable press"], s:3, r:10},
    {o:["Curls"], s:3, r:10},
    {o:["Forearm pushdown","Tricep press"], s:3, r:10},
    {o:["Shoulder press","Arnold press"], s:3, r:10},
    {o:["Shoulder raise","Cable lateral raises"], s:3, r:10},
    {o:["Cable curls","Hammer curls"], s:3, r:10},
    {o:["Tricep extension"], s:3, r:10}
  ]},
  {id:"d3", name:"Legs & Cardio", ex:[
    {o:["Leg curls"], s:3, r:10},
    {o:["Calf raises"], s:3, r:10},
    {o:["Leg extensions"], s:3, r:10},
    {o:["Leg press"], s:3, r:10},
    {o:["Run","Incline walk"], s:1, r:"15 min", cardio:1, c:"Run at 7–8 mph, or incline walk at 3–4 mph."},
    {o:["Air bike"], s:1, r:"15 min", cardio:1}
  ]},
  {id:"d4", name:"Push", ex:[
    {o:["Shoulder press","Shoulder raise"], s:3, r:10},
    {o:["Bench"], s:3, r:10},
    {o:["Dips","Lateral raises","Cable lateral raises"], s:3, r:10},
    {o:["Triceps press","Extensions","Kickbacks"], s:3, r:10},
    {o:["Front delt flies","Cable front delt raise"], s:3, r:10},
    {o:["Decline press machine"], s:3, r:10},
    {o:["Incline chest machine","Incline press"], s:3, r:10},
    {o:["Alternating dumbbell pullover"], s:3, r:10}
  ]},
  {id:"d5", name:"Pull / Double Arms", ex:[
    {o:["Rear delt flies"], s:3, r:10},
    {o:["Shrugs","Face pulls"], s:3, r:10},
    {o:["Seated rows"], s:3, r:10},
    {o:["Curls"], s:3, r:10},
    {o:["Cable pullover"], s:3, r:10},
    {o:["Pulldown","Mountain rows"], s:3, r:10},
    {o:["Cable curls"], s:3, r:10},
    {o:["Cable crossover"], s:3, r:10}
  ]},
  {id:"d6", name:"Legs & Core", ex:[
    {o:["Leg curls"], s:3, r:10},
    {o:["Calf raises"], s:3, r:10},
    {o:["Leg extensions"], s:3, r:10},
    {o:["Leg press"], s:3, r:10},
    {o:["Flutter kicks"], s:4, r:15},
    {o:["Dead bug"], s:4, r:15},
    {o:["Glute bridge"], s:4, r:15},
    {o:["Russian twist"], s:4, r:15}
  ]}
];
