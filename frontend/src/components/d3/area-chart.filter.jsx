import React, { useState, useMemo } from 'react';
import AreaChart from './area-chart';

const AreaChartWithFilters = ({ data }) => {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [yearRange, setYearRange] = useState([2000, 2030]);

  const regions = useMemo(
    () => ['All', ...new Set(data.map((d) => d.region).filter(Boolean))],
    [data],
  );
  const topics = useMemo(
    () => ['All', ...new Set(data.map((d) => d.topic).filter(Boolean))],
    [data],
  );

  const filteredData = useMemo(() => {
    return data
      .filter((d) => {
        const year = +d.start_year || +d.end_year || 0;
        return (
          (selectedRegion === 'All' || d.region === selectedRegion) &&
          (selectedTopic === 'All' || d.topic === selectedTopic) &&
          year >= yearRange[0] &&
          year <= yearRange[1]
        );
      })
      .map((d) => ({
        ...d,
        year: +d.start_year || +d.end_year || 0,
        intensity: +d.intensity || 0,
        relevance: +d.relevance || 0,
        likelihood: +d.likelihood || 0,
      }));
  }, [data, selectedRegion, selectedTopic, yearRange]);

  return (
    <div style={{ padding: '1rem' }}>
      <div
        className="filters"
        style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}
      >
        <div>
          <label>Region:</label>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Topic:</label>
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Year Range:</label>
          <input
            type="number"
            value={yearRange[0]}
            onChange={(e) => setYearRange([+e.target.value, yearRange[1]])}
            style={{ width: '60px', marginRight: '5px' }}
          />
          -
          <input
            type="number"
            value={yearRange[1]}
            onChange={(e) => setYearRange([yearRange[0], +e.target.value])}
            style={{ width: '60px', marginLeft: '5px' }}
          />
        </div>
      </div>

      <AreaChart data={filteredData} />
    </div>
  );
};

export default AreaChartWithFilters;
