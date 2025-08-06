// // src/components/charts/TopicIntensityBarChart.tsx
// import React, { useEffect, useRef } from 'react';
// import * as d3 from 'd3';

// const TopicIntensityBarChart = ({ data }) => {
//   const ref = useRef<SVGSVGElement | null>(null);

//   useEffect(() => {
//     if (!data.length) return;

//     const margin = { top: 20, right: 30, bottom: 50, left: 60 };
//     const width = 500 - margin.left - margin.right;
//     const height = 300 - margin.top - margin.bottom;

//     const svg = d3
//       .select(ref.current)
//       .html('')
//       .append('g')
//       .attr('transform', `translate(${margin.left},${margin.top})`);

//     // Aggregate intensity per topic
//     const topicMap = d3.rollup(
//       data,
//       (v) => d3.sum(v, (d) => d.intensity),
//       (d) => d.topic
//     );

//     const dataset = Array.from(topicMap, ([topic, intensity]) => ({ topic, intensity }));

//     const x = d3
//       .scaleBand()
//       .domain(dataset.map((d) => d.topic))
//       .range([0, width])
//       .padding(0.2);

//     const y = d3.scaleLinear().domain([0, d3.max(dataset, (d) => d.intensity)!]).range([height, 0]);

//     svg
//       .append('g')
//       .attr('transform', `translate(0,${height})`)
//       .call(d3.axisBottom(x));

//     svg.append('g').call(d3.axisLeft(y));

//     svg
//       .selectAll('.bar')
//       .data(dataset)
//       .enter()
//       .append('rect')
//       .attr('x', (d) => x(d.topic)!)
//       .attr('y', (d) => y(d.intensity))
//       .attr('width', x.bandwidth())
//       .attr('height', (d) => height - y(d.intensity))
//       .attr('fill', '#3f51b5');
//   }, [data]);

//   return <svg ref={ref} width={500} height={300} />;
// };

// export default TopicIntensityBarChart;
