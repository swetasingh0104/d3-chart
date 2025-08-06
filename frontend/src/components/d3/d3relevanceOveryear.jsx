import * as d3 from 'd3';
import React, { useEffect, useRef } from 'react';

const D3LineChart = ({ data, width = 1000, height = 660 }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    const margin = { top: 50, right: 200, bottom: 50, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Extract all unique region names (excluding 'year')
    const allRegions = new Set();
    data.forEach((d) => {
      Object.keys(d).forEach((key) => {
        if (key !== 'year') allRegions.add(key);
      });
    });
    const regionKeys = Array.from(allRegions);

    // Extract all years for consistent x-axis and line building
    const allYears = data.map((d) => +d.year);

    // Prepare lines (make sure all years exist per region)
    const lines = regionKeys.map((region) => {
      const values = allYears.map((year) => {
        const row = data.find((d) => +d.year === year);
        return {
          year,
          value: row && row[region] !== undefined ? +row[region] : null,
        };
      });
      return { id: region, values };
    });

    const allValues = lines
      .flatMap((line) => line.values)
      .map((v) => v.value)
      .filter((v) => v !== null);

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(allYears))
      .range([0, innerWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(allValues)])
      .nice()
      .range([innerHeight, 0]);

    const color = d3.scaleOrdinal(d3.schemeCategory10).domain(regionKeys);

    const lineGenerator = d3
      .line()
      .defined((d) => d.value !== null)
      .x((d) => xScale(d.year))
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX); // Smooth curves

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Axis
    g.append('g')
      .attr('transform', `translate(0, ${innerHeight})`)
      .call(d3.axisBottom(xScale).tickFormat(d3.format('d')));

    // Y Axis
    g.append('g').call(d3.axisLeft(yScale));

    // Draw lines
    lines.forEach((lineData) => {
      g.append('path')
        .datum(lineData.values)
        .attr('fill', 'none')
        .attr('stroke', color(lineData.id))
        .attr('stroke-width', 2)
        .attr('d', lineGenerator);
    });

    // Draw legend
    const legend = svg
      .append('g')
      .attr(
        'transform',
        `translate(${innerWidth + margin.left + 20}, ${margin.top})`,
      );

    lines.forEach((lineData, i) => {
      const row = legend
        .append('g')
        .attr('transform', `translate(0, ${i * 20})`);
      row
        .append('rect')
        .attr('width', 10)
        .attr('height', 10)
        .attr('fill', color(lineData.id));
      row
        .append('text')
        .attr('x', 15)
        .attr('y', 10)
        .attr('font-size', '12px')
        .text(lineData.id);
    });
  }, [data, width, height]);

  return <svg ref={svgRef} width="100%" height={height} />;
};

export default D3LineChart;
