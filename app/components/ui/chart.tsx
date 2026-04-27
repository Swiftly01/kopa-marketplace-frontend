"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@/app/lib/utils";

const THEMES = {
  light: "",
  dark: ".dark",
} as const;

export type ChartConfig = {
  [key: string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | {
        color?: string;
        theme?: never;
      }
    | {
        color?: never;
        theme: Record<keyof typeof THEMES, string>;
      }
  );
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig;
    children: React.ReactNode;
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        ref={ref}
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />

        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});

ChartContainer.displayName = "Chart";

function ChartStyle({
  id,
  config,
}: {
  id: string;
  config: ChartConfig;
}) {
  const colorConfig = Object.entries(config).filter(
    ([, item]) => item.color || item.theme
  );

  if (!colorConfig.length) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, item]) => {
    const color =
      item.theme?.[theme as keyof typeof item.theme] ||
      item.color;

    return color
      ? `--color-${key}: ${color};`
      : null;
  })
  .filter(Boolean)
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

/* -----------------------------
   Custom tooltip types
------------------------------ */

type TooltipPayloadItem = {
  name?: string;
  value?: number | string;
  dataKey?: string;
  color?: string;
  payload?: {
    fill?: string;
    [key: string]: unknown;
  };
};

type ChartTooltipContentProps = {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  className?: string;
  labelFormatter?: (
    label: React.ReactNode,
    payload: TooltipPayloadItem[]
  ) => React.ReactNode;
  labelClassName?: string;
  color?: string;
  nameKey?: string;
  labelKey?: string;
  hideLabel?: boolean;
  hideIndicator?: boolean;
} & React.ComponentProps<"div">;

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  ChartTooltipContentProps
>((props, ref) => {
  const {
    active,
    payload = [],
    className,
    hideLabel = false,
    hideIndicator = false,
    label,
    labelFormatter,
    labelClassName,
    color,
    nameKey,
    labelKey,
  } = props;

  const { config } = useChart();

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload.length) return null;

    const item = payload[0];

    const key =
      labelKey ||
      item?.dataKey ||
      item?.name ||
      "value";

    const itemConfig = getPayloadConfigFromPayload(
      config,
      item,
      key
    );

    const value =
      !labelKey && typeof label === "string"
        ? config[label]?.label || label
        : itemConfig?.label;

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      );
    }

    if (!value) return null;

    return (
      <div className={cn("font-medium", labelClassName)}>
        {value}
      </div>
    );
  }, [
    payload,
    hideLabel,
    label,
    labelFormatter,
    labelClassName,
    labelKey,
    config,
  ]);

  if (!active || !payload.length) return null;

  return (
    <div
      ref={ref}
      className={cn(
        "grid min-w-[8rem] gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-xs shadow-xl",
        className
      )}
    >
      {tooltipLabel}

      <div className="grid gap-1.5">
        {payload.map((item, i) => {
          const key =
            nameKey ||
            item.name ||
            item.dataKey ||
            "value";

          const itemConfig = getPayloadConfigFromPayload(
            config,
            item,
            key
          );

          const indicatorColor =
            color ||
            item.payload?.fill ||
            item.color;

          return (
            <div
              key={`${item.dataKey}-${i}`}
              className="flex items-center gap-2"
            >
              {!hideIndicator && (
                <div
                  className="h-2 w-2 rounded-[2px]"
                  style={{
                    backgroundColor: indicatorColor,
                  }}
                />
              )}

              <span className="text-muted-foreground">
                {itemConfig?.label || item.name}
              </span>

              {item.value !== undefined && (
                <span className="ml-auto font-mono">
                  {Number(item.value).toLocaleString()}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

ChartTooltipContent.displayName = "ChartTooltip";

const ChartLegend = RechartsPrimitive.Legend;

/* -----------------------------
   Custom legend types
------------------------------ */

type LegendItem = {
  value?: string;
  dataKey?: string;
  color?: string;
};

type ChartLegendContentProps = {
  payload?: LegendItem[];
  verticalAlign?: "top" | "bottom" | "middle";
  hideIcon?: boolean;
  className?: string;
} & React.ComponentProps<"div">;

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  ChartLegendContentProps
>(
  (
    {
      className,
      payload = [],
      verticalAlign = "bottom",
      hideIcon = false,
    },
    ref
  ) => {
    const { config } = useChart();

    if (!payload.length) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center gap-4",
          verticalAlign === "top"
            ? "pb-3"
            : "pt-3",
          className
        )}
      >
        {payload.map((item, i) => {
          const itemConfig =
            getPayloadConfigFromPayload(
              config,
              item,
              String(
                item.dataKey ||
                item.value ||
                ""
              )
            );

          return (
            <div
              key={`${item.value}-${i}`}
              className="flex items-center gap-2"
            >
              {!hideIcon && (
                <div
                  className="h-2 w-2 rounded-[2px]"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}

              <span>
                {itemConfig?.label || item.value}
              </span>
            </div>
          );
        })}
      </div>
    );
  }
);

ChartLegendContent.displayName = "ChartLegend";

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (
    typeof payload !== "object" ||
    payload === null
  ) {
    return undefined;
  }

  return config[key];
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
};