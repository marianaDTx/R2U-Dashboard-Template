import type { Point, ChartSerieConfig, ChartTypeEnum, AggregationType, WindowType } from '@r2ut/r2ut-dashboards-apexcharts';

/**
 * Generate mock data for dashboard charts.
 * 
 * NOTE: This function receives aggregation and window parameters (as required by the plugin API)
 * but INTENTIONALLY IGNORES them for demo simplicity.
 * 
 * In a real application, you would use these parameters to construct your database query:
 * 
 * 
 * For this demo, we always return simple random walk data regardless of these settings.
 */
export const generateMockData = async<T extends ChartTypeEnum>(
    serie: ChartSerieConfig<T> & { id: string },
    from: Date,
    to: Date,
    _aggregation?: AggregationType,  // IGNORED - for demo simplicity
    _window?: WindowType,             // IGNORED - for demo simplicity
): Promise<Point[]> => {
    // Seed random number generator based on serie id for consistent data per series
    const seed = serie.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const points: Point[] = [];

    // Calculate how many data points to generate (20-100 based on time range)
    const hoursDiff = (to.getTime() - from.getTime()) / (1000 * 60 * 60);
    const numPoints = Math.min(Math.max(Math.floor(hoursDiff / 2), 20), 100);
    const step = hoursDiff / numPoints;

    // Starting value based on series (so different series have different ranges)
    let value = 50 + (seed % 30);

    for (let i = 0; i <= numPoints; i++) {
        const timestamp = new Date(from.getTime() + i * step * 60 * 60 * 1000);

        // Random walk: value changes slightly each step
        value += (Math.random() - 0.45) * 10;
        value = Math.max(10, Math.min(90, value)); // Clamp between 10-90

        points.push({
            X: timestamp,
            Y: Math.round(value * 100) / 100, // Round to 2 decimal places
        });
    }

    return points;
};
