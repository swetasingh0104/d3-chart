import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const AreaChart = ({ data, width = 1200, height = 400 }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear existing content

    const margin = { top: 40, right: 30, bottom: 40, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.year))
      .range([0, innerWidth]);

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(data, (d) => Math.max(d.intensity, d.likelihood, d.relevance)) ||
          100,
      ])
      .nice()
      .range([innerHeight, 0]);

    const area = (key, color) =>
      d3
        .area()
        .x((d) => x(d.year))
        .y0(innerHeight)
        .y1((d) => y(d[key]))
        .curve(d3.curveMonotoneX);

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(x).tickFormat(d3.format('d')));

    g.append('g').call(d3.axisLeft(y));

    // Areas
    const keys = [
      { key: 'intensity', color: '#ff6f61' },
      { key: 'likelihood', color: '#2b83ba' },
      { key: 'relevance', color: '#abdda4' },
    ];

    keys.forEach(({ key, color }) => {
      g.append('path')
        .datum(data)
        .attr('fill', color)
        .attr('opacity', 0.4)
        .attr('stroke', color)
        .attr('stroke-width', 1.5)
        .attr('d', area(key, color));
    });

    // Legend
    const legend = svg
      .append('g')
      .attr('transform', `translate(${width - 150}, 10)`);

    keys.forEach(({ key, color }, i) => {
      const yOffset = i * 20;
      legend
        .append('rect')
        .attr('x', 0)
        .attr('y', yOffset)
        .attr('width', 15)
        .attr('height', 15)
        .attr('fill', color)
        .attr('opacity', 0.6);
      legend
        .append('text')
        .attr('x', 20)
        .attr('y', yOffset + 12)
        .text(key)
        .style('font-size', '12px');
    });
  }, [data]);

  return <svg ref={svgRef} width="100%" height={height} />;
};

export default AreaChart;
