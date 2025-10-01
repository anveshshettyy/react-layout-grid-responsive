"use client";

import React, { useState, useCallback } from "react";
import { WidthProvider, Responsive } from "react-grid-layout";
import type { Layout as RGLLayout } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

type Layouts = Record<string, RGLLayout[]>;

const ResponsiveGridLayout = WidthProvider(Responsive);

const initialItems: string[] = ["0", "1", "2", "3", "4", "5", "6"];

const generateLayouts = (itemsOrder: string[]): Layouts => {
    
    const lgLayout = itemsOrder.map((item, i) => ({
        i: item,
        x: (i % 4) * 2,
        y: Math.floor(i / 5) * 2,
        w: 2,
        h: 2,
    }));

    const mdLayout = itemsOrder.map((item, i) => ({
        i: item,
        x: (i % 3) * 2,
        y: Math.floor(i / 3) * 2,
        w: 2,
        h: 2,
    }));
    
    const smLayout = itemsOrder.map((item, i) => ({
        i: item,
        x: 0,
        y: i,
        w: 1, 
        h: 2,
    }));

    return {
        lg: lgLayout,
        md: mdLayout,
        sm: smLayout.map(l => ({...l, w: 5})),
        xs: smLayout.map(l => ({...l, w: 5})),
        xxs: smLayout.map(l => ({...l, w: 5})),
    };
};

const GridSync: React.FC = () => {
    const [items, setItems] = useState<string[]>(initialItems);
    const [layouts, setLayouts] = useState<Layouts>(generateLayouts(initialItems));

    const onLayoutChange = useCallback((currentLayout: RGLLayout[], allLayouts: Layouts) => {
        const sortedLayout = [...currentLayout].sort((a, b) => {
            if (a.y === b.y) {
                return a.x - b.x;
            }
            return a.y - b.y;
        });

        const newItemsOrder = sortedLayout.map(item => item.i);

        if (JSON.stringify(newItemsOrder) !== JSON.stringify(items)) {
            setItems(newItemsOrder);
            setLayouts(generateLayouts(newItemsOrder));
        }
    }, [items]);

    return (
        <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            onLayoutChange={onLayoutChange}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 10, md: 6, sm: 1, xs: 1, xxs: 1 }}
            rowHeight={30}
        >
            {items.map((key) => (
                <div key={key} style={{ border: "1px solid #333", background: "#eee" }}>
                    <span style={{ fontSize: "2rem", padding: "10px" }}>{key}</span>
                </div>
            ))}
        </ResponsiveGridLayout>
    );
};

export default GridSync;
