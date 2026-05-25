import json

def point_in_polygon(x, y, poly):
    """
    Ray casting algorithm to determine if a point (x, y) is inside a polygon.
    poly is a list of points [[x1, y1], [x2, y2], ...]
    """
    n = len(poly)
    inside = False
    p1x, p1y = poly[0]
    for i in range(n + 1):
        p2x, p2y = poly[i % n]
        if y > min(p1y, p2y):
            if y <= max(p1y, p2y):
                if x <= max(p1x, p2x):
                    if p1y != p2y:
                        xinters = (y - p1y) * (p2x - p1x) / (p2y - p1y) + p1x
                    if p1x == p2x or x <= xinters:
                        inside = not inside
        p1x, p1y = p2x, p2y
    return inside

def point_in_multipolygon(x, y, multipoly):
    """
    multipoly is a list of polygons, where each polygon is a list of rings (outer + holes).
    We check if the point is in the outer ring of any polygon, and not in its holes.
    """
    for poly in multipoly:
        # outer ring is first element
        outer_ring = poly[0]
        if point_in_polygon(x, y, outer_ring):
            # Check if it falls in any holes
            in_hole = False
            for hole in poly[1:]:
                if point_in_polygon(x, y, hole):
                    in_hole = True
                    break
            if not in_hole:
                return True
    return False

def main():
    # Load Hangzhou boundary
    with open('c:/UTS KS/data/hangzhou.geojson', 'r', encoding='utf-8') as f:
        hz_boundary = json.load(f)
        
    # Load University summary
    with open('c:/UTS KS/data/univ_summary.json', 'r', encoding='utf-8') as f:
        univ_summary = json.load(f)
        
    features = univ_summary['features_list']
    districts = hz_boundary['features']
    
    filtered_univs = []
    outside_univs = []
    
    for u in features:
        lng, lat = u['lng'], u['lat']
        if lng is None or lat is None:
            continue
            
        found_district = None
        for dist in districts:
            geom = dist['geometry']
            props = dist['properties']
            district_name = props.get('NAME_3', props.get('NAME_2', 'Unknown'))
            district_nl = props.get('NL_NAME_3', props.get('NL_NAME_2', 'Unknown'))
            
            geom_type = geom['type']
            coords = geom['coordinates']
            
            is_inside = False
            if geom_type == 'Polygon':
                is_inside = point_in_multipolygon(lng, lat, [coords])
            elif geom_type == 'MultiPolygon':
                is_inside = point_in_multipolygon(lng, lat, coords)
                
            if is_inside:
                found_district = {
                    'name_en': district_name,
                    'name_zh': district_nl
                }
                break
                
        if found_district:
            u['district'] = found_district
            filtered_univs.append(u)
        else:
            outside_univs.append(u)
            
    print(f"Total universities inside Hangzhou: {len(filtered_univs)}")
    print(f"Total universities outside Hangzhou (filtered out): {len(outside_univs)}")
    
    # Save the output
    output = {
        'total': len(filtered_univs),
        'universities': filtered_univs,
        'filtered_out_count': len(outside_univs),
        'filtered_out': [u['name'] for u in outside_univs]
    }
    
    with open('c:/UTS KS/data/univ_hangzhou_clean.json', 'w', encoding='utf-8') as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
        
    print("Filtered university data saved to c:/UTS KS/data/univ_hangzhou_clean.json")

if __name__ == '__main__':
    main()
