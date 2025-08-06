import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  Box,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';

const PestImpactByTopic = ({ data }) => {
  const svgRef = useRef(null);
  const [filters, setFilters] = useState({
    topic: '',
    sector: '',
    region: '',
    end_year: '',
  });

  const getUnique = (key) => [
    ...new Set(data.map((item) => item[key]).filter(Boolean)),
  ];

  const filtered = data.filter(
    (item) =>
      (!filters.topic || item.topic === filters.topic) &&
      (!filters.sector || item.sector === filters.sector) &&
      (!filters.region || item.region === filters.region) &&
      (!filters.end_year || String(item.end_year) === filters.end_year),
  );

  const pestGroups = [
    'Political',
    'Economic',
    'Social',
    'Technological',
    'Environmental',
    'Legal',
  ];

  const aggregated = d3.rollups(
    filtered,
    (v) => ({
      avgIntensity: d3.mean(v, (d) => +d.intensity || 0),
      avgRelevance: d3.mean(v, (d) => +d.relevance || 0),
    }),
    (d) => d.pestle,
  );

  const pestData = pestGroups.map((pest) => {
    const found = aggregated.find(([key]) => key === pest);
    return {
      pestle: pest,
      intensity: found?.[1].avgIntensity || 0,
      relevance: found?.[1].avgRelevance || 0,
    };
  });

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    const margin = { top: 30, right: 30, bottom: 40, left: 50 },
      width = 500 - margin.left - margin.right,
      height = 300 - margin.top - margin.bottom;

    const g = svg
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x0 = d3
      .scaleBand()
      .domain(pestData.map((d) => d.pestle))
      .range([0, width])
      .padding(0.2);

    const x1 = d3
      .scaleBand()
      .domain(['intensity', 'relevance'])
      .range([0, x0.bandwidth()])
      .padding(0.1);

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(pestData, (d) => Math.max(d.intensity, d.relevance)) || 1,
      ])
      .nice()
      .range([height, 0]);

    const color = d3
      .scaleOrdinal()
      .domain(['intensity', 'relevance'])
      .range(['#42a5f5', '#66bb6a']);

    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x0));

    g.append('g').call(d3.axisLeft(y));

    const groups = g
      .selectAll('g.layer')
      .data(pestData)
      .enter()
      .append('g')
      .attr('transform', (d) => `translate(${x0(d.pestle)},0)`);

    groups
      .selectAll('rect')
      .data((d) => [
        { key: 'intensity', value: d.intensity },
        { key: 'relevance', value: d.relevance },
      ])
      .enter()
      .append('rect')
      .attr('x', (d) => x1(d.key))
      .attr('y', (d) => y(d.value))
      .attr('width', x1.bandwidth())
      .attr('height', (d) => height - y(d.value))
      .attr('fill', (d) => color(d.key));

    // Legend
    const legend = svg
      .append('g')
      .attr('transform', `translate(${width - 100}, 10)`);
    ['intensity', 'relevance'].forEach((key, i) => {
      legend
        .append('rect')
        .attr('x', 0)
        .attr('y', i * 20)
        .attr('width', 10)
        .attr('height', 10)
        .attr('fill', color(key));

      legend
        .append('text')
        .attr('x', 15)
        .attr('y', i * 20 + 9)
        .text(key)
        .style('font-size', 12);
    });
  }, [pestData]);

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        PEST Impact by Topic
      </Typography>

      <Grid container spacing={2}>
        {['topic', 'sector', 'region', 'end_year'].map((key) => (
          <Grid item xs={12} sm={6} md={3} key={key}>
            <FormControl fullWidth size="small">
              <InputLabel>{key.toUpperCase()}</InputLabel>
              <Select
                value={filters[key]}
                label={key.toUpperCase()}
                onChange={(e) =>
                  setFilters({ ...filters, [key]: e.target.value })
                }
              >
                <MenuItem value="">All</MenuItem>
                {getUnique(key === 'end_year' ? 'end_year' : key).map((val) => (
                  <MenuItem key={val} value={String(val)}>
                    {val}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        ))}
      </Grid>

      <svg ref={svgRef} style={{ marginTop: 20 }}></svg>
    </Box>
  );
};

export default PestImpactByTopic;
