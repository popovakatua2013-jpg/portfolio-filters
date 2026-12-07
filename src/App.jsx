import React, { Component } from 'react';
import './App.css';
import { projects } from './data';
import Toolbar from './components/Toolbar';
import ProjectList from './components/ProjectList';

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.filters = ['All', 'Websites', 'Flayers', 'Business Cards'];
    this.state = { selected: 'All' };
    this.onSelectFilter = this.onSelectFilter.bind(this);
  }

  onSelectFilter(filter) {
    this.setState({ selected: filter });
  }

  render() {
    const filtered =
      this.state.selected === 'All'
        ? projects
        : projects.filter((p) => p.category === this.state.selected);

    return (
      <div className="portfolio">
        <Toolbar
          filters={this.filters}
          selected={this.state.selected}
          onSelectFilter={this.onSelectFilter}
        />
        <ProjectList projects={filtered} />
      </div>
    );
  }
}
