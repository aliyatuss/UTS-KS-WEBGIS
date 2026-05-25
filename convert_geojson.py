import json

def convert_to_js(geojson_path, js_path, var_name):
    print(f"Mengonversi {geojson_path} menjadi {js_path}...")
    with open(geojson_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    js_content = f"// Data spasial hasil konversi otomatis untuk akses offline CORS-free\nconst {var_name} = {json.dumps(data, ensure_ascii=False)};\n"
    
    with open(js_path, 'w', encoding='utf-8') as f_out:
        f_out.write(js_content)
    print("Konversi berhasil!")

if __name__ == "__main__":
    convert_to_js("c:/UTS KS/data/hangzhou.geojson", "c:/UTS KS/data/hangzhou_geojson.js", "hangzhouGeojson")
    convert_to_js("c:/UTS KS/data/univ_hangzhou.geojson", "c:/UTS KS/data/univ_hangzhou_geojson.js", "univHangzhouGeojson")
