// components/TopicTreemap.jsx
import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const TopicTreemap = ({ data, width = 1150, height = 500 }) => {
  const ref = useRef();

  useEffect(() => {
    if (!data.length) return;

    const root = d3
      .hierarchy({ children: data })
      .sum((d) => d.value)
      .sort((a, b) => b.value - a.value);

    const treemapLayout = d3.treemap().size([width, height]).padding(3);
    treemapLayout(root);

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const color = d3.scaleOrdinal(d3.schemeTableau10);

    const nodes = svg
      .selectAll('g')
      .data(root.leaves())
      .enter()
      .append('g')
      .attr('transform', (d) => `translate(${d.x0},${d.y0})`);

    nodes
      .append('rect')
      .attr('width', (d) => d.x1 - d.x0)
      .attr('height', (d) => d.y1 - d.y0)
      .attr('fill', (_, i) => color(i))
      .append('title')
      .text((d) => `${d.data.name}: ${d.data.value}`);

    nodes
      .append('text')
      .attr('x', 4)
      .attr('y', 14)
      .text((d) => d.data.name)
      .style('font-size', '12px')
      .style('fill', 'white')
      .style('pointer-events', 'none');
  }, [data]);

  return <svg ref={ref} width="100%" height={height} />;
};

export default TopicTreemap;
