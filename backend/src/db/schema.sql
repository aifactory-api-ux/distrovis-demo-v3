CREATE TABLE IF NOT EXISTS plantas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    ubicacion VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS centros_distribucion (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    ubicacion VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS ordenes (
    id SERIAL PRIMARY KEY,
    planta_id INTEGER NOT NULL REFERENCES plantas(id),
    centro_id INTEGER NOT NULL REFERENCES centros_distribucion(id),
    producto VARCHAR(255) NOT NULL,
    cantidad INTEGER NOT NULL,
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) NOT NULL DEFAULT 'pendiente'
);

CREATE INDEX IF NOT EXISTS idx_ordenes_planta_id ON ordenes(planta_id);
CREATE INDEX IF NOT EXISTS idx_ordenes_centro_id ON ordenes(centro_id);
CREATE INDEX IF NOT EXISTS idx_ordenes_estado ON ordenes(estado);
CREATE INDEX IF NOT EXISTS idx_ordenes_fecha_creacion ON ordenes(fecha_creacion);

INSERT INTO plantas (nombre, ubicacion) VALUES
    ('Planta Norte', 'Ciudad A'),
    ('Planta Sur', 'Ciudad B'),
    ('Planta Este', 'Ciudad C')
ON CONFLICT DO NOTHING;

INSERT INTO centros_distribucion (nombre, ubicacion) VALUES
    ('CD Norte', 'Ciudad A'),
    ('CD Sur', 'Ciudad B'),
    ('CD Este', 'Ciudad C')
ON CONFLICT DO NOTHING;

INSERT INTO ordenes (planta_id, centro_id, producto, cantidad, estado) VALUES
    (1, 1, 'Producto A', 100, 'pendiente'),
    (1, 2, 'Producto B', 150, 'completada'),
    (2, 1, 'Producto C', 200, 'pendiente'),
    (2, 3, 'Producto D', 50, 'completada'),
    (3, 2, 'Producto E', 75, 'pendiente')
ON CONFLICT DO NOTHING;