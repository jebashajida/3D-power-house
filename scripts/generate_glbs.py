#!/usr/bin/env python3
"""Create compact placeholder-equivalent GLBs when Blender is unavailable.

The canonical editable source is ../blender/build_power_house_assets.py. This
writer uses the same metric dimensions and naming so the web project remains
runnable in environments without Blender.
"""
import json, math, struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "models"

COLORS = {
    "concrete": (0.30, 0.33, 0.32, 1), "wall": (0.72, 0.75, 0.70, 1),
    "charcoal": (0.09, 0.12, 0.12, 1), "cabinet": (0.32, 0.39, 0.37, 1),
    "steel": (0.35, 0.39, 0.39, 1), "copper": (0.55, 0.24, 0.09, 1),
    "safety": (0.92, 0.55, 0.06, 1), "red": (0.72, 0.06, 0.04, 1),
    "green": (0.12, 0.62, 0.30, 1), "screen": (0.05, 0.45, 0.55, 1),
    "battery": (0.13, 0.18, 0.20, 1), "white": (0.86, 0.88, 0.84, 1),
    "yellow": (0.95, 0.72, 0.12, 1), "glass": (0.12, 0.26, 0.28, 1),
}

def box(name, p, s, mat): return {"shape":"box", "name":name, "p":p, "s":s, "mat":mat}
def cyl(name, p, s, mat): return {"shape":"cylinder", "name":name, "p":p, "s":s, "mat":mat}

ASSETS = {
 "power-house-shell.glb": [
  box("PH_Floor",(0,-.1,0),(16,.2,20),"concrete"), box("PH_BackWall",(0,2.25,-10),(16,4.5,.25),"wall"),
  box("PH_WestWall",(-8,2.25,0),(.25,4.5,20),"wall"), box("PH_EastWall",(8,2.25,0),(.25,4.5,20),"wall"),
  box("PH_FrontWest",(-5.25,2.25,10),(5.5,4.5,.25),"wall"), box("PH_FrontEast",(5.25,2.25,10),(5.5,4.5,.25),"wall"),
  box("PH_FrontLintel",(0,3.85,10),(5,1.3,.25),"wall"), box("PH_Roof",(0,4.6,0),(16.5,.25,20.5),"charcoal"),
  box("PH_BatteryPartition",(4.8,2.25,-5.2),(6.2,4.5,.16),"wall"), box("PH_BatteryWall",(1.75,2.25,-7.6),(.16,4.5,4.8),"wall"),
  box("PH_DoorHeader",(1.75,3.8,-5.9),(.18,1.4,1.8),"charcoal"),
  box("PH_TrenchA",(-2.8,.02,-1.5),(1.05,.06,13),"charcoal"), box("PH_TrenchB",(2.6,.02,1.5),(.9,.06,9),"charcoal"),
 ],
 "mv-switchgear.glb": [
  box("EQ_SwitchgearBody",(0,1.2,0),(.92,2.4,.78),"cabinet"), box("EQ_SwitchgearPlinth",(0,.08,0),(1,.16,.86),"charcoal"),
  box("EQ_UpperDoor",(0,1.75,.405),(.82,.78,.035),"steel"), box("EQ_LowerDoor",(0,.68,.405),(.82,1.18,.035),"steel"),
  box("EQ_RelayDisplay",(0,1.84,.43),(.34,.2,.045),"screen"), box("EQ_Label",(0,2.24,.43),(.5,.09,.045),"white"),
  cyl("EQ_GreenLamp",(-.18,1.51,.445),(.055,.035,.055),"green"), cyl("EQ_RedLamp",(.02,1.51,.445),(.055,.035,.055),"red"),
  cyl("EQ_Selector",(.22,1.51,.445),(.07,.04,.07),"charcoal"), box("EQ_Hazard",(0,.82,.445),(.32,.28,.04),"yellow"),
 ],
 "dry-transformer.glb": [
  box("EQ_TransformerBase",(0,.1,0),(2.7,.2,1.9),"charcoal"), box("EQ_TransformerEnclosure",(0,1.2,0),(2.55,2.2,1.75),"steel"),
  box("EQ_VentFront",(0,1.12,.9),(1.8,.78,.04),"charcoal"), box("EQ_VentTop",(0,2.2,.5),(1.6,.18,.04),"charcoal"),
  cyl("EQ_BushingA",(-.78,2.5,0),(.16,.55,.16),"copper"), cyl("EQ_BushingB",(0,2.5,0),(.16,.55,.16),"copper"), cyl("EQ_BushingC",(.78,2.5,0),(.16,.55,.16),"copper"),
  box("EQ_TransformerLabel",(0,1.75,.9),(.74,.28,.045),"white"),
 ],
 "control-desk.glb": [
  box("EQ_Desk",(0,.76,0),(2.8,.18,.85),"cabinet"), box("EQ_DeskLeft",(-1.15,.38,0),(.28,.76,.72),"cabinet"), box("EQ_DeskRight",(1.15,.38,0),(.28,.76,.72),"cabinet"),
  box("EQ_Console",(0,1.22,-.25),(2.5,.82,.18),"charcoal"), box("EQ_ScreenA",(-.68,1.3,-.35),(.9,.48,.05),"screen"), box("EQ_ScreenB",(.45,1.3,-.35),(.9,.48,.05),"screen"),
  box("EQ_Keyboard",(0,.88,.16),(1.1,.05,.34),"charcoal"), cyl("EQ_EStop",(1.05,.92,.15),(.1,.08,.1),"red"),
 ],
 "battery-rack.glb": [
  box("EQ_BatteryFrameTop",(0,1.85,0),(2.8,.1,.7),"steel"), box("EQ_BatteryFrameMid",(0,.96,0),(2.8,.1,.7),"steel"), box("EQ_BatteryFrameBase",(0,.08,0),(2.8,.1,.7),"steel"),
  box("EQ_PostL",(-1.34,.98,0),(.1,1.9,.7),"steel"), box("EQ_PostR",(1.34,.98,0),(.1,1.9,.7),"steel"),
 ] + [box(f"EQ_Battery_{row}_{i}",(-1.04+i*.52,.48+row*.88,0),(.42,.55,.54),"battery") for row in range(2) for i in range(5)]
   + [cyl(f"EQ_Terminal_{row}_{i}",(-1.04+i*.52,.78+row*.88,.0),(.055,.07,.055),"red" if i%2 else "copper") for row in range(2) for i in range(5)],
 "cable-tray.glb": [
  box("EQ_TrayRailL",(-.48,0,0),(.08,.16,4),"steel"), box("EQ_TrayRailR",(.48,0,0),(.08,.16,4),"steel"),
 ] + [box(f"EQ_TrayRung_{i}",(0,0,-1.8+i*.4),(1,.08,.06),"steel") for i in range(10)]
   + [box(f"EQ_Cable_{i}",(-.3+i*.2,.08,0),(.07,.07,4),"red" if i==0 else "charcoal") for i in range(4)],
 "safety-station.glb": [
  box("EQ_SafetyBack",(0,1.1,0),(.8,1.6,.08),"yellow"), cyl("EQ_Extinguisher",(-.16,.85,.11),(.16,.72,.16),"red"),
  box("EQ_EyewashBasin",(.18,.72,.16),(.32,.12,.25),"white"), cyl("EQ_EyewashPipe",(.18,.38,.08),(.05,.65,.05),"steel"),
  box("EQ_SafetyLabel",(0,1.65,.08),(.58,.26,.035),"green"),
 ],
 "personnel-door.glb": [
  box("DOOR_Panel",(0,1.35,0),(2.3,2.7,.12),"charcoal"), box("DOOR_Window",(0,1.75,.07),(.68,.7,.035),"glass"), cyl("DOOR_Handle",(-.82,1.18,.1),(.06,.18,.06),"steel"),
 ],
}

def geometry(shape):
    if shape == "box":
        p=[(-.5,-.5,.5),(.5,-.5,.5),(.5,.5,.5),(-.5,.5,.5),(.5,-.5,-.5),(-.5,-.5,-.5),(-.5,.5,-.5),(.5,.5,-.5),(-.5,.5,.5),(.5,.5,.5),(.5,.5,-.5),(-.5,.5,-.5),(-.5,-.5,-.5),(.5,-.5,-.5),(.5,-.5,.5),(-.5,-.5,.5),(.5,-.5,.5),(.5,-.5,-.5),(.5,.5,-.5),(.5,.5,.5),(-.5,-.5,-.5),(-.5,-.5,.5),(-.5,.5,.5),(-.5,.5,-.5)]
        n=[(0,0,1)]*4+[(0,0,-1)]*4+[(0,1,0)]*4+[(0,-1,0)]*4+[(1,0,0)]*4+[(-1,0,0)]*4
        idx=sum(([i,i+1,i+2,i,i+2,i+3] for i in range(0,24,4)),[])
        return p,n,idx
    sides=16; p=[]; n=[]; idx=[]
    for i in range(sides+1):
        a=2*math.pi*i/sides; x,z=math.cos(a)*.5,math.sin(a)*.5
        p += [(x,-.5,z),(x,.5,z)]; n += [(math.cos(a),0,math.sin(a))]*2
    for i in range(sides): idx += [i*2,i*2+1,i*2+3,i*2,i*2+3,i*2+2]
    top=len(p); p += [(0,.5,0)]+[(math.cos(2*math.pi*i/sides)*.5,.5,math.sin(2*math.pi*i/sides)*.5) for i in range(sides)]; n += [(0,1,0)]*(sides+1)
    bot=len(p); p += [(0,-.5,0)]+[(math.cos(2*math.pi*i/sides)*.5,-.5,math.sin(2*math.pi*i/sides)*.5) for i in range(sides)]; n += [(0,-1,0)]*(sides+1)
    for i in range(sides): idx += [top,top+1+i,top+1+(i+1)%sides,bot,bot+1+(i+1)%sides,bot+1+i]
    return p,n,idx

def write_glb(path, parts):
    blob=bytearray(); views=[]; access=[]; meshes=[]; nodes=[]; mats=[]; mat_idx={}
    def add(data, target):
        while len(blob)%4: blob.append(0)
        off=len(blob); blob.extend(data); views.append({"buffer":0,"byteOffset":off,"byteLength":len(data),"target":target}); return len(views)-1
    geom_cache={}
    for shape in ("box","cylinder"):
        pos,nor,ind=geometry(shape)
        pbytes=b''.join(struct.pack('<3f',*v) for v in pos); nbytes=b''.join(struct.pack('<3f',*v) for v in nor); ibytes=struct.pack('<'+'H'*len(ind),*ind)
        pv,nv,iv=add(pbytes,34962),add(nbytes,34962),add(ibytes,34963)
        mins=[min(v[i] for v in pos) for i in range(3)]; maxs=[max(v[i] for v in pos) for i in range(3)]
        access.extend([{"bufferView":pv,"componentType":5126,"count":len(pos),"type":"VEC3","min":mins,"max":maxs},{"bufferView":nv,"componentType":5126,"count":len(nor),"type":"VEC3"},{"bufferView":iv,"componentType":5123,"count":len(ind),"type":"SCALAR"}])
        geom_cache[shape]=(len(access)-3,len(access)-2,len(access)-1)
    for part in parts:
        m=part['mat']
        if m not in mat_idx:
            mat_idx[m]=len(mats); color=COLORS[m]
            mats.append({"name":f"MAT_{m}","pbrMetallicRoughness":{"baseColorFactor":color,"metallicFactor":.55 if m in ('steel','copper') else .05,"roughnessFactor":.48},"doubleSided":False})
        pa,na,ia=geom_cache[part['shape']]
        meshes.append({"name":part['name'],"primitives":[{"attributes":{"POSITION":pa,"NORMAL":na},"indices":ia,"material":mat_idx[m]}]})
        nodes.append({"name":part['name'],"mesh":len(meshes)-1,"translation":list(part['p']),"scale":list(part['s'])})
    doc={"asset":{"version":"2.0","generator":"Gridline deterministic GLB builder; canonical Blender source included"},"scene":0,"scenes":[{"name":path.stem,"nodes":list(range(len(nodes)))}],"nodes":nodes,"meshes":meshes,"materials":mats,"buffers":[{"byteLength":len(blob)}],"bufferViews":views,"accessors":access}
    js=json.dumps(doc,separators=(',',':')).encode(); js += b' ' * ((4-len(js)%4)%4)
    while len(blob)%4: blob.append(0)
    total=12+8+len(js)+8+len(blob)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,total)+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(blob),b'BIN\0')+blob)

OUT.mkdir(parents=True,exist_ok=True)
for filename, parts in ASSETS.items(): write_glb(OUT/filename,parts)
print(f"Generated {len(ASSETS)} GLBs in {OUT}")
