export interface TimePeriodEvent {
    year: number;
    description: string;
}

export interface TimePeriod {
    id: number;
    startYear: number;
    endYear: number;
    title: string;
    events: TimePeriodEvent[];
}

export interface PointCoordinates {
    x: number;
    y: number;
    angle: number;
}

export interface CircleState {
    rotation: number;
    activeIndex: number;
}