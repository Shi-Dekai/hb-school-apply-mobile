import * as echarts from 'echarts/core';
import {
    BarChart,
    type BarSeriesOption,
    LineChart,
    type LineSeriesOption,
    PieChart,
    type PieSeriesOption,
    ScatterChart,
    type ScatterSeriesOption,
    EffectScatterChart,
} from 'echarts/charts';
import {
    TitleComponent,
    type TitleComponentOption,
    TooltipComponent,
    type TooltipComponentOption,
    LegendComponent,
    type LegendComponentOption,
    GridComponent,
    type GridComponentOption,
    DataZoomComponent,
    type DataZoomComponentOption,
    DatasetComponent,
    type DatasetComponentOption,
    TransformComponent,
    MarkAreaComponent,
    type MarkAreaComponentOption,
} from 'echarts/components';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([
    TitleComponent,
    TooltipComponent,
    LegendComponent,
    GridComponent,
    DataZoomComponent,
    DatasetComponent,
    TransformComponent,
    BarChart,
    LineChart,
    PieChart,
    ScatterChart,
    EffectScatterChart,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
    MarkAreaComponent,
]);

// 通过 ComposeOption 来组合出一个只有必须组件和图表的 Option 类型
export type ECOption = echarts.ComposeOption<
    | BarSeriesOption
    | LineSeriesOption
    | PieSeriesOption
    | ScatterSeriesOption
    | TitleComponentOption
    | TooltipComponentOption
    | LegendComponentOption
    | GridComponentOption
    | DataZoomComponentOption
    | DatasetComponentOption
    | MarkAreaComponentOption
>;

export default echarts;
