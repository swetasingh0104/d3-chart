import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const PieChartReport = ({
  data,
  width = 350,
  height = 370,
  title = 'Sector Distribution',
}) => {
  const ref = useRef();
  const colorRef = useRef(); // For custom legend

  useEffect(() => {
    if (!data || data.length === 0) return;

    // Clear previous chart
    d3.select(ref.current).selectAll('*').remove();

    const radius = Math.min(width, height) / 2;

    const svg = d3
      .select(ref.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    const color = d3
      .scaleOrdinal()
      .domain(data.map((d) => d.label))
      .range(d3.schemeTableau10);

    const pie = d3.pie().value((d) => d.value);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);

    const arcs = svg.selectAll('arc').data(pie(data)).enter().append('g');

    arcs
      .append('path')
      .attr('d', arc)
      .attr('fill', (d) => color(d.data.label))
      .attr('stroke', '#fff')
      .style('stroke-width', '2px');

    arcs
      .append('text')
      .attr('transform', (d) => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .style('font-size', '0.75rem')
      .style('fill', '#333');

    // Render custom legend
    if (colorRef.current) {
      colorRef.current.innerHTML = ''; // Clear old
      data.forEach((d, i) => {
        const legendItem = document.createElement('div');
        legendItem.style.display = 'flex';
        legendItem.style.alignItems = 'center';
        legendItem.style.marginBottom = '4px';

        const colorBox = document.createElement('span');
        colorBox.style.width = '12px';
        colorBox.style.height = '12px';
        colorBox.style.marginRight = '8px';
        colorBox.style.borderRadius = '2px';
        colorBox.style.backgroundColor = color(d.label);

        const label = document.createElement('span');
        label.style.fontSize = '0.875rem';
        label.style.color = '#333';
        label.innerText = d.label;

        legendItem.appendChild(colorBox);
        legendItem.appendChild(label);
        colorRef.current.appendChild(legendItem);
      });
    }
  }, [data, width, height]);

  return (
    <div className="rounded-xl shadow-lg p-4 bg-white w-full max-w-md">
      <h2 className="text-lg font-semibold text-center mb-4">{title}</h2>
      <div ref={ref} className="flex justify-center" />
      <div ref={colorRef} className="mt-4 grid grid-cols-2 gap-2 text-sm" />
    </div>
  );
};

export default PieChartReport;
