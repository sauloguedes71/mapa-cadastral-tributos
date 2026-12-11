var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TodasasQuadras_1 = new ol.format.GeoJSON();
var features_TodasasQuadras_1 = format_TodasasQuadras_1.readFeatures(json_TodasasQuadras_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TodasasQuadras_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TodasasQuadras_1.addFeatures(features_TodasasQuadras_1);
var lyr_TodasasQuadras_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TodasasQuadras_1, 
                style: style_TodasasQuadras_1,
                popuplayertitle: 'Todas as Quadras',
                interactive: true,
    title: 'Todas as Quadras<br />\
    <img src="styles/legend/TodasasQuadras_1_0.png" /> Setor 01<br />\
    <img src="styles/legend/TodasasQuadras_1_1.png" /> Setor 02<br />\
    <img src="styles/legend/TodasasQuadras_1_2.png" /> Setor 03<br />\
    <img src="styles/legend/TodasasQuadras_1_3.png" /> Setor 04<br />\
    <img src="styles/legend/TodasasQuadras_1_4.png" /> Setor 05<br />\
    <img src="styles/legend/TodasasQuadras_1_5.png" /> Setor 06<br />\
    <img src="styles/legend/TodasasQuadras_1_6.png" /> Setor 07<br />\
    <img src="styles/legend/TodasasQuadras_1_7.png" /> Setor 08<br />\
    <img src="styles/legend/TodasasQuadras_1_8.png" /> Setor 09<br />\
    <img src="styles/legend/TodasasQuadras_1_9.png" /> Setor 10<br />\
    <img src="styles/legend/TodasasQuadras_1_10.png" /> Setor 11<br />\
    <img src="styles/legend/TodasasQuadras_1_11.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_TodasasQuadras_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TodasasQuadras_1];
lyr_TodasasQuadras_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'descri____o': 'descri____o', 'layer': 'layer', });
lyr_TodasasQuadras_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'descri____o': 'TextEdit', 'layer': 'TextEdit', });
lyr_TodasasQuadras_1.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'descri____o': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_TodasasQuadras_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});