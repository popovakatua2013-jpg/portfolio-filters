import { Component } from 'react';
import Toolbar from './Toolbar.jsx';
import ProjectList from './ProjectList.jsx';
import { projects } from '../data.js';

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = { selected: 'All' };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  getFilteredProjects() {
    const { selected } = this.state;
    if (selected === 'All') return projects;
    return projects.filter((project) => project.category === selected);
  }

  render() {
    const { selected } = this.state;
    const filters = ['All', ...new Set(projects.map((p) => p.category))];

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={this.getFilteredProjects()} />
      </div>
    );
  }
}
