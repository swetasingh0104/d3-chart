// src/components/RegionRiskMap.jsx
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import { useEffect, useRef } from 'react';

export default function RegionRiskMap({ data }) {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const width = 960;
    const height = 550;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const projection = d3
      .geoNaturalEarth1()
      .scale(160)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);
    const colorScale = d3.scaleSequential(d3.interpolateOrRd).domain([0, 100]);

    const regionCentroids = {
      Asia: [100, 40],
      Europe: [10, 50],
      Africa: [20, 5],
      'North America': [-100, 40],
      'South America': [-60, -15],
      Oceania: [140, -25],
      'Central America': [-85, 15],
      World: [0, 0],
      'Middle East': [45, 30],
      'Eastern Europe': [30, 55],
      'Western Europe': [-5, 50],
      'Northern America': [-95, 45],
    };

    d3.json(
      'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
    ).then((worldData) => {
      const countries = feature(
        worldData,
        worldData.objects.countries,
      ).features;

      const regionSum = d3.rollups(
        data,
        (v) => d3.sum(v, (d) => d.intensity || 0),
        (d) => d.region,
      );

      console.log({ regionSum });
      const regionMap = new Map(regionSum);

      svg
        .append('g')
        .selectAll('path')
        .data(countries)
        .join('path')
        .attr('d', path)
        .attr('fill', '#eee')
        .attr('stroke', '#aaa');

      Object.entries(regionCentroids).forEach(([region, coords]) => {
        const value = regionMap.get(region) || 0;
        const projected = projection(coords);
        if (!projected) return;

        svg
          .append('circle')
          .attr('cx', projected[0])
          .attr('cy', projected[1])
          .attr('r', Math.sqrt(value) * 0.8)
          .attr('fill', colorScale(value))
          .attr('stroke', '#000')
          .attr('stroke-width', 0.5);

        svg
          .append('text')
          .attr('x', projected[0])
          .attr('y', projected[1] + 4)
          .text(region)
          .style('font-size', '12px')
          .style('text-anchor', 'middle');
      });
    });
  }, [data]);

  return (
    <div>
      <h2>Region-Wise Risk Intensity Map</h2>
      <svg ref={svgRef} width="100%" height={550}></svg>
    </div>
  );
}
