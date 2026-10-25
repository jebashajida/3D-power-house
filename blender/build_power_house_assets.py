"""Blender 4.x: build and export the Gridline power-house component library.

Run headlessly:
  blender --background --python blender/build_power_house_assets.py

All dimensions are metres. Files are exported to ../public/models by default.
"""
import bpy
import math
from pathlib import Path

OUTPUT_DIR = Path(__file__).resolve().parents[1] / "public" / "models"
EXPORT_GLBS = True
SAVE_LIBRARY_BLEND = True

PALETTE = {
    "Concrete": (0.30, 0.33, 0.32, 1), "Wall": (0.72, 0.75, 0.70, 1),
    "Charcoal": (0.09, 0.12, 0.12, 1), "Cabinet": (0.32, 0.39, 0.37, 1),
    "Steel": (0.35, 0.39, 0.39, 1), "Copper": (0.55, 0.24, 0.09, 1),
    "Safety": (0.92, 0.55, 0.06, 1), "Red": (0.72, 0.06, 0.04, 1),
    "Green": (0.12, 0.62, 0.30, 1), "Screen": (0.05, 0.45, 0.55, 1),
    "Battery": (0.13, 0.18, 0.20, 1), "White": (0.86, 0.88, 0.84, 1),
    "Yellow": (0.95, 0.72, 0.12, 1), "Glass": (0.12, 0.26, 0.28, 0.42),
}

def reset_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    for block in bpy.data.materials: bpy.data.materials.remove(block)
    bpy.context.scene.unit_settings.system = 'METRIC'
    bpy.context.scene.unit_settings.scale_length = 1.0
    bpy.context.scene.render.engine = 'BLENDER_EEVEE_NEXT'

def material(name):
    if name in bpy.data.materials: return bpy.data.materials[name]
    mat = bpy.data.materials.new(name=f"MAT_{name}")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = PALETTE[name]
    bsdf.inputs['Metallic'].default_value = 0.55 if name in {'Steel','Copper'} else 0.05
    bsdf.inputs['Roughness'].default_value = 0.48
    if name == 'Glass':
        bsdf.inputs['Alpha'].default_value = PALETTE[name][3]
        bsdf.inputs['Transmission Weight'].default_value = 0.15
        mat.surface_render_method = 'DITHERED'
    return mat

def box(name, location, dimensions, mat, bevel=0.025):
    bpy.ops.mesh.primitive_cube_add(location=location)
    obj = bpy.context.object; obj.name = name; obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        mod = obj.modifiers.new('Edge softening', 'BEVEL'); mod.width = min(bevel, min(dimensions) * .18); mod.segments = 2
    obj.data.materials.append(material(mat)); return obj

def cylinder(name, location, radius, depth, mat, rotation=(0,0,0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=radius, depth=depth, location=location, rotation=rotation)
    obj=bpy.context.object; obj.name=name; obj.data.materials.append(material(mat)); return obj

def begin_asset(name):
    collection=bpy.data.collections.new(name); bpy.context.scene.collection.children.link(collection)
    bpy.context.view_layer.active_layer_collection=bpy.context.view_layer.layer_collection.children[name]
    return collection

def finish_asset(name, collection):
    for obj in collection.objects: obj.select_set(True)
    if EXPORT_GLBS:
        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=str(OUTPUT_DIR / f"{name}.glb"), export_format='GLB', use_selection=True, export_apply=True, export_yup=True)
    for obj in collection.objects: obj.select_set(False)

def build_shell():
    c=begin_asset('power-house-shell')
    box('PH_Floor',(0,-.1,0),(16,.2,20),'Concrete',0); box('PH_BackWall',(0,2.25,-10),(16,4.5,.25),'Wall')
    box('PH_WestWall',(-8,2.25,0),(.25,4.5,20),'Wall'); box('PH_EastWall',(8,2.25,0),(.25,4.5,20),'Wall')
    box('PH_FrontWest',(-5.25,2.25,10),(5.5,4.5,.25),'Wall'); box('PH_FrontEast',(5.25,2.25,10),(5.5,4.5,.25),'Wall')
    box('PH_FrontLintel',(0,3.85,10),(5,1.3,.25),'Wall'); box('PH_Roof',(0,4.6,0),(16.5,.25,20.5),'Charcoal')
    box('PH_BatteryPartition',(4.8,2.25,-5.2),(6.2,4.5,.16),'Wall'); box('PH_BatteryWall',(1.75,2.25,-7.6),(.16,4.5,4.8),'Wall')
    box('PH_TrenchA',(-2.8,.02,-1.5),(1.05,.06,13),'Charcoal',0); box('PH_TrenchB',(2.6,.02,1.5),(.9,.06,9),'Charcoal',0)
    finish_asset('power-house-shell',c)

def build_switchgear():
    c=begin_asset('mv-switchgear')
    box('EQ_SwitchgearBody',(0,1.2,0),(.92,2.4,.78),'Cabinet'); box('EQ_SwitchgearPlinth',(0,.08,0),(1,.16,.86),'Charcoal')
    box('EQ_UpperDoor',(0,1.75,.405),(.82,.78,.035),'Steel',.008); box('EQ_LowerDoor',(0,.68,.405),(.82,1.18,.035),'Steel',.008)
    box('EQ_RelayDisplay',(0,1.84,.43),(.34,.2,.045),'Screen',.008); box('EQ_Label',(0,2.24,.43),(.5,.09,.045),'White',.005)
    cylinder('EQ_GreenLamp',(-.18,1.51,.445),.055,.035,'Green',(math.pi/2,0,0)); cylinder('EQ_RedLamp',(.02,1.51,.445),.055,.035,'Red',(math.pi/2,0,0)); cylinder('EQ_Selector',(.22,1.51,.445),.07,.04,'Charcoal',(math.pi/2,0,0))
    box('EQ_Hazard',(0,.82,.445),(.32,.28,.04),'Yellow',.005); finish_asset('mv-switchgear',c)

def build_transformer():
    c=begin_asset('dry-transformer')
    box('EQ_TransformerBase',(0,.1,0),(2.7,.2,1.9),'Charcoal'); box('EQ_TransformerEnclosure',(0,1.2,0),(2.55,2.2,1.75),'Steel')
    box('EQ_VentFront',(0,1.12,.9),(1.8,.78,.04),'Charcoal',.006); box('EQ_TransformerLabel',(0,1.75,.9),(.74,.28,.045),'White',.005)
    for i,x in enumerate((-.78,0,.78)): cylinder(f'EQ_Bushing_{i}',(x,2.5,0),.16,.55,'Copper')
    finish_asset('dry-transformer',c)

def build_control_desk():
    c=begin_asset('control-desk')
    box('EQ_Desk',(0,.76,0),(2.8,.18,.85),'Cabinet'); box('EQ_DeskLeft',(-1.15,.38,0),(.28,.76,.72),'Cabinet'); box('EQ_DeskRight',(1.15,.38,0),(.28,.76,.72),'Cabinet')
    box('EQ_Console',(0,1.22,-.25),(2.5,.82,.18),'Charcoal'); box('EQ_ScreenA',(-.68,1.3,-.35),(.9,.48,.05),'Screen'); box('EQ_ScreenB',(.45,1.3,-.35),(.9,.48,.05),'Screen')
    box('EQ_Keyboard',(0,.88,.16),(1.1,.05,.34),'Charcoal'); cylinder('EQ_EStop',(1.05,.92,.15),.1,.08,'Red'); finish_asset('control-desk',c)

def build_battery():
    c=begin_asset('battery-rack')
    for name,p,d in [('Top',(0,1.85,0),(2.8,.1,.7)),('Mid',(0,.96,0),(2.8,.1,.7)),('Base',(0,.08,0),(2.8,.1,.7)),('PostL',(-1.34,.98,0),(.1,1.9,.7)),('PostR',(1.34,.98,0),(.1,1.9,.7))]: box(f'EQ_BatteryFrame{name}',p,d,'Steel')
    for row in range(2):
        for i in range(5):
            x=-1.04+i*.52; y=.48+row*.88
            box(f'EQ_Battery_{row}_{i}',(x,y,0),(.42,.55,.54),'Battery'); cylinder(f'EQ_Terminal_{row}_{i}',(x,y+.3,0),.055,.07,'Red' if i%2 else 'Copper')
    finish_asset('battery-rack',c)

def build_tray():
    c=begin_asset('cable-tray')
    box('EQ_TrayRailL',(-.48,0,0),(.08,.16,4),'Steel'); box('EQ_TrayRailR',(.48,0,0),(.08,.16,4),'Steel')
    for i in range(10): box(f'EQ_TrayRung_{i}',(0,0,-1.8+i*.4),(1,.08,.06),'Steel',.005)
    for i in range(4): box(f'EQ_Cable_{i}',(-.3+i*.2,.08,0),(.07,.07,4),'Red' if i==0 else 'Charcoal',.015)
    finish_asset('cable-tray',c)

def build_safety():
    c=begin_asset('safety-station'); box('EQ_SafetyBack',(0,1.1,0),(.8,1.6,.08),'Yellow'); cylinder('EQ_Extinguisher',(-.16,.85,.11),.16,.72,'Red'); box('EQ_EyewashBasin',(.18,.72,.16),(.32,.12,.25),'White'); cylinder('EQ_EyewashPipe',(.18,.38,.08),.05,.65,'Steel'); box('EQ_SafetyLabel',(0,1.65,.08),(.58,.26,.035),'Green'); finish_asset('safety-station',c)

def build_door():
    c=begin_asset('personnel-door'); box('DOOR_Panel',(0,1.35,0),(2.3,2.7,.12),'Charcoal'); box('DOOR_Window',(0,1.75,.07),(.68,.7,.035),'Glass'); cylinder('DOOR_Handle',(-.82,1.18,.1),.06,.18,'Steel',(math.pi/2,0,0)); finish_asset('personnel-door',c)

reset_scene()
for builder in (build_shell,build_switchgear,build_transformer,build_control_desk,build_battery,build_tray,build_safety,build_door): builder()
if SAVE_LIBRARY_BLEND:
    OUTPUT_DIR.mkdir(parents=True,exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT_DIR/'power-house-component-library.blend'))
print(f'Gridline component library complete: {OUTPUT_DIR}')
