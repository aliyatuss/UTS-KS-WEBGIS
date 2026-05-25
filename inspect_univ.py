import json
import sys

def main():
    # Read the university geojson
    with open('c:/UTS KS/data/univ_hangzhou.geojson', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    features = data['features']
    
    summary = {
        'total_features': len(features),
        'by_geom_type': {},
        'features_list': []
    }
    
    for i, feat in enumerate(features):
        geom = feat['geometry']
        properties = feat['properties']
        geom_type = geom['type']
        
        summary['by_geom_type'][geom_type] = summary['by_geom_type'].get(geom_type, 0) + 1
        
        # Calculate a simple centroid for visualization if it's a polygon
        coords = geom['coordinates']
        lat, lng = None, None
        if geom_type == 'Point':
            lng, lat = coords[0], coords[1]
        elif geom_type == 'Polygon':
            # simple average of outer ring
            ring = coords[0]
            lngs = [c[0] for c in ring]
            lats = [c[1] for c in ring]
            lng = sum(lngs) / len(lngs)
            lat = sum(lats) / len(lats)
        elif geom_type == 'MultiPolygon':
            # simple average of first outer ring
            ring = coords[0][0]
            lngs = [c[0] for c in ring]
            lats = [c[1] for c in ring]
            lng = sum(lngs) / len(lngs)
            lat = sum(lats) / len(lats)
            
        summary['features_list'].append({
            'index': i,
            'geom_type': geom_type,
            'name': properties.get('name', 'Unnamed'),
            'osm_id': properties.get('osm_id'),
            'osm_type': properties.get('osm_type'),
            'lat': lat,
            'lng': lng
        })
        
    with open('c:/UTS KS/data/univ_summary.json', 'w', encoding='utf-8') as f_out:
        json.dump(summary, f_out, ensure_ascii=False, indent=2)
        
    print("Inspection completed. Summary saved to c:/UTS KS/data/univ_summary.json")

if __name__ == '__main__':
    main()
