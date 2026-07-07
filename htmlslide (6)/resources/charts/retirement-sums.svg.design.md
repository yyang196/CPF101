Story:
  Takeaway: "FRS (全额退休存款) 设为 $220,400，是公积金会员最核心的退休储蓄基准标杆。"
  Hero_Point: "FRS (全额)"
  Key_Data_Points: { Min: "110200", Max: "440800", Start: "110200", End: "440800" }
  Insight_Marker: "Hero call-out (Ellipse callout) on FRS to emphasize it as the core benchmark."
Color_Mapping:
  Hero: "rgba(225,164,194,1)"
  Series2: "rgba(120,120,120,1)"
Design_Review: "Judge the plan as a design director seeing it at the REAL display size (the display: line) — answer each briefly: (1) First glance: what does the eye land on first? The FRS column in accent color and its callout. (2) Breathing: 3 columns over 960px width. Will use 120px bars with large gaps, centered. (3) Families: Value labels above bars, one style. (4) Color: Accent for FRS, context for BRS and ERS. (5) Device: Ellipse callout above FRS. Change: none."
Type_Fit: "Tier S. plot_top=28, baseline_y=522. Max value 440800. Top headroom: 28 + 30 + 12 = 70. Max bar height = 522 - 70 = 452. Scale = 452 / 450000 = 0.001. Fits well."
Scale_Math: "Max value 440800 -> Ceiling to 450000. Plot_Height = 522 - 70 = 452. Scale = 452 / 450000 = 0.001004. Let's use 0.001. Max bar height = 440.8. Top of max bar = 522 - 440.8 = 81.2. Fits top headroom. Bar width = 140. Gap = 120. Total width = 3*140 + 2*120 = 660. Centered: start x = (960 - 660) / 2 = 150."
Collision_Resolution: "3 bars, plenty of space. Callout on FRS will not collide."
Coordinates:
  Bar1: { value: 110200, height: 110, y: 412, x: 150 }
  Bar2: { value: 220400, height: 220, y: 302, x: 410 }
  Bar3: { value: 440800, height: 441, y: 81, x: 670 }
  Callout: { cx: 480, cy: 200 }