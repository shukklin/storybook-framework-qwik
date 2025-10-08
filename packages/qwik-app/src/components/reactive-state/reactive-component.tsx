import { component$, useSignal } from "@builder.io/qwik";

export type ReactiveComponentProps = { state: { count: number } };
export const ReactiveComponent = component$(
  ({ state }: ReactiveComponentProps) => {
    const value = useSignal('');
    
    return ( 
      <div>
        {state?.count}
        <button
          onClick$={() => (state !== undefined ? (state.count += 1) : void 0)}
        >
          increase
        </button>
        <input bind:value={value}/>
      </div>
    );
  },
);
