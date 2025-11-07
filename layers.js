var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PET_HOSPITAL_1 = new ol.format.GeoJSON();
var features_PET_HOSPITAL_1 = format_PET_HOSPITAL_1.readFeatures(json_PET_HOSPITAL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PET_HOSPITAL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PET_HOSPITAL_1.addFeatures(features_PET_HOSPITAL_1);
cluster_PET_HOSPITAL_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_PET_HOSPITAL_1
});
var lyr_PET_HOSPITAL_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_PET_HOSPITAL_1, 
                style: style_PET_HOSPITAL_1,
                popuplayertitle: 'PET_HOSPITAL สถานที่ชั่วคราว',
                interactive: true,
                title: '<img src="styles/legend/PET_HOSPITAL_1.png" /> PET_HOSPITAL สถานที่ชั่วคราว'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_PET_HOSPITAL_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_PET_HOSPITAL_1];
lyr_PET_HOSPITAL_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_PET_HOSPITAL_1.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_PET_HOSPITAL_1.set('fieldLabels', {'Name': 'header label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_PET_HOSPITAL_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});