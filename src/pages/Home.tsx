import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Hero } from '../sections/Hero';
import { Story } from '../sections/Story';
import { Menu } from '../sections/Menu';
import { ChefSpecial } from '../sections/ChefSpecial';
import { Experience } from '../sections/Experience';
import { Gallery } from '../sections/Gallery';
import { Reservation } from '../sections/Reservation';
import { Location } from '../sections/Location';
import type { MenuCategory } from '../types';

export function Home() {
  const [selectedMenuCategory, setSelectedMenuCategory] =
    useState<MenuCategory>('All');

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#171614]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Story />
        <Menu
          activeCategory={selectedMenuCategory}
          onCategoryChange={setSelectedMenuCategory}
        />
        <ChefSpecial />
        <Experience />
        <Gallery />
        <Reservation />
        <Location />
      </main>
      <Footer onSelectMenuCategory={setSelectedMenuCategory} />
    </div>
  );
}
