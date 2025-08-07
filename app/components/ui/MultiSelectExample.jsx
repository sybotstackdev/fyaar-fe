"use client"
import React, { useState } from 'react'
import MultiSelect from './MultiSelect'

const MultiSelectExample = () => {
  const [selectedGenres, setSelectedGenres] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedTags, setSelectedTags] = useState([])

  const genreOptions = [
    { value: 'action', label: 'Action' },
    { value: 'comedy', label: 'Comedy' },
    { value: 'drama', label: 'Drama' },
    { value: 'horror', label: 'Horror' },
    { value: 'romance', label: 'Romance' },
    { value: 'sci-fi', label: 'Science Fiction' },
    { value: 'thriller', label: 'Thriller' },
    { value: 'documentary', label: 'Documentary' }
  ]

  const categoryOptions = [
    { value: 'movies', label: 'Movies' },
    { value: 'tv-shows', label: 'TV Shows' },
    { value: 'web-series', label: 'Web Series' },
    { value: 'short-films', label: 'Short Films' },
    { value: 'documentaries', label: 'Documentaries' }
  ]

  const tagOptions = [
    { value: 'trending', label: 'Trending' },
    { value: 'popular', label: 'Popular' },
    { value: 'new-release', label: 'New Release' },
    { value: 'award-winning', label: 'Award Winning' },
    { value: 'critically-acclaimed', label: 'Critically Acclaimed' },
    { value: 'indie', label: 'Indie' },
    { value: 'blockbuster', label: 'Blockbuster' }
  ]

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">MultiSelect Examples</h2>
      
      {/* Basic MultiSelect */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">Genres</h3>
        <MultiSelect
          options={genreOptions}
          value={selectedGenres}
          onChange={(e) => setSelectedGenres(e.target.value)}
          placeholder="Select genres..."
          label="Select Genres"
          name="genres"
          required
        />
        <p className="text-sm text-gray-600">
          Selected: {selectedGenres.length > 0 ? selectedGenres.join(', ') : 'None'}
        </p>
      </div>

      {/* MultiSelect with different size */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">Categories (Large)</h3>
        <MultiSelect
          options={categoryOptions}
          value={selectedCategories}
          onChange={(e) => setSelectedCategories(e.target.value)}
          placeholder="Select categories..."
          label="Select Categories"
          name="categories"
          size="lg"
          maxDisplay={2}
        />
        <p className="text-sm text-gray-600">
          Selected: {selectedCategories.length > 0 ? selectedCategories.join(', ') : 'None'}
        </p>
      </div>

      {/* MultiSelect with error state */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">Tags</h3>
        <MultiSelect
          options={tagOptions}
          value={selectedTags}
          onChange={(e) => setSelectedTags(e.target.value)}
          placeholder="Select tags..."
          label="Select Tags"
          name="tags"
          error={selectedTags.length === 0 ? "Please select at least one tag" : false}
        />
        <p className="text-sm text-gray-600">
          Selected: {selectedTags.length > 0 ? selectedTags.join(', ') : 'None'}
        </p>
      </div>

      {/* Disabled MultiSelect */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">Disabled MultiSelect</h3>
        <MultiSelect
          options={genreOptions}
          value={['action', 'comedy']}
          onChange={() => {}}
          placeholder="This is disabled..."
          label="Disabled Example"
          name="disabled"
          disabled
        />
      </div>
    </div>
  )
}

export default MultiSelectExample 