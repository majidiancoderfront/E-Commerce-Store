'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { sanitizeInput } from '@/lib/validation';

interface SearchBarProps {
  products: Product[];
  onSearch: (filteredProducts: Product[]) => void;
}

export default function SearchBar({ products, onSearch }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const handleSearch = (term: string, category: string) => {
    const sanitizedTerm = sanitizeInput(term);
    setSearchTerm(sanitizedTerm);
    setSelectedCategory(category);

    let filtered = products;

    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (sanitizedTerm) {
      const lowerTerm = sanitizedTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(lowerTerm) ||
          p.description.toLowerCase().includes(lowerTerm)
      );
    }

    onSearch(filtered);
  };

  return (
    <div className="search-card mb-4">
      <div className="row g-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="جستجوی محصولات..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value, selectedCategory)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => handleSearch(searchTerm, e.target.value)}
          >
            <option value="">همه دسته‌بندی‌ها</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

