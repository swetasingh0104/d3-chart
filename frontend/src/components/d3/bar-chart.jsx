// components/D3BarChart.jsx
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3BarChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    if (!data.length) return;

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove(); // clear previous

    const margin = { top: 40, right: 20, bottom: 50, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const g = svg
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x0 = d3
      .scaleBand()
      .domain(data.map((d) => d.topic))
      .rangeRound([0, width])
      .paddingInner(0.1);

    const keys = ['intensity', 'likelihood', 'relevance'];

    const x1 = d3
      .scaleBand()
      .domain(keys)
      .rangeRound([0, x0.bandwidth()])
      .padding(0.05);

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(data, (d) => Math.max(d.intensity, d.likelihood, d.relevance)) ||
          10,
      ])
      .nice()
      .range([height, 0]);

    const color = d3
      .scaleOrdinal()
      .domain(keys)
      .range(['#4daf4a', '#377eb8', '#ff7f00']);

    g.append('g')
      .selectAll('g')
      .data(data)
      .join('g')
      .attr('transform', (d) => `translate(${x0(d.topic)},0)`)
      .selectAll('rect')
      .data((d) => keys.map((key) => ({ key, value: d[key] })))
      .join('rect')
      .attr('x', (d) => x1(d.key))
      .attr('y', (d) => y(d.value))
      .attr('width', x1.bandwidth())
      .attr('height', (d) => height - y(d.value))
      .attr('fill', (d) => color(d.key));

    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x0));

    g.append('g').call(d3.axisLeft(y));

    // Legend
    const legend = g
      .append('g')
      .attr('transform', `translate(${width - 100}, -30)`);

    keys.forEach((key, i) => {
      const group = legend
        .append('g')
        .attr('transform', `translate(0, ${i * 20})`);
      group
        .append('rect')
        .attr('width', 10)
        .attr('height', 10)
        .attr('fill', color(key));
      group
        .append('text')
        .attr('x', 15)
        .attr('y', 10)
        .text(key)
        .attr('font-size', '12px');
    });
  }, [data]);

  return <svg ref={ref}></svg>;
};

export default D3BarChart;
