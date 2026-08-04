import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CollectionCard({ category }) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
      <Link to={`/shop?category=${category.slug}`} className="collection-card">
        <div className="collection-card__frame" aria-hidden="true" />
        <h3>{category.label}</h3>
        <style>{`
          .collection-card { display: block; }
          .collection-card__frame {
            aspect-ratio: 4 / 5;
            background: repeating-linear-gradient(135deg, var(--c-ivory-dim), var(--c-ivory-dim) 10px, var(--c-ivory) 10px, var(--c-ivory) 20px);
            margin-bottom: var(--sp-2);
          }
          .collection-card h3 { font-size: 1.1rem; text-align: center; }
        `}</style>
      </Link>
    </motion.div>
  );
}
