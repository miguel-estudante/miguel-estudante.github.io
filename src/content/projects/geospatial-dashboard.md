---
title: Geospatial dashboard
summary: A map for exploring road accidents in the UK.
cover: ./geospatial-dashboard-cover.png
order: 4
color: '#a3acb1'
ending: '[M]ap folded'
stack: [JavaScript, Leaflet, Turf, Tailwind CSS, Express, PostgreSQL]
links:
  - label: Code
    href: https://github.com/miguel-estudante/GeoSpatial-Data-Map
  - label: Demo video
    href: https://www.youtube.com/watch?v=DXZ7-XzTdCU
---

This is a web map for exploring road accidents in the UK. I built it with a classmate for a university course on geospatial systems.

![Map of the UK with accidents grouped into numbered clusters, beside charts of severity, casualties and weekdays](./geospatial-dashboard-statistics.png)

Accidents are coloured by severity and grouped into clusters when zoomed out. A sidebar charts whatever is on the map, so the numbers follow every filter. You can also add, edit and delete accidents, or import a CSV file of new ones.

## Filtering by place

Accidents can be filtered by severity, weather and day of the week, or by distance from a point you click.

![Map of London showing only the accidents within a 5 km circle around Camden Town](./geospatial-dashboard-radius.png)

There is also a heatmap, and a view that colours each district by its number of accidents. Selecting a district shows the accidents inside it.

![Map of UK districts in shades of blue, darker where there were more accidents](./geospatial-dashboard-districts.png)

## Counting accidents by district

The district view needs to know which of 374 districts each accident falls in. Testing every accident against every boundary was too slow, so the server keeps the districts' bounding boxes in an R-tree. Looking up an accident there usually leaves one to three candidates, and only those get the exact boundary check.

## Limits

The full dataset has too many accidents to draw at once, so the map only shows the first two weeks of 2021. Choosing the dates would be the next thing to add.
