import {
  animate,
  animateChild,
  animation,
  group,
  query,
  style,
  transition,
  trigger
} from "./chunk-BVFO2N3S.js";

// src/content/examples/animations/src/app/animations.ts
var transitionAnimation = animation([
  style({
    height: "{{ height }}",
    opacity: "{{ opacity }}",
    backgroundColor: "{{ backgroundColor }}"
  }),
  animate("{{ time }}")
]);
var slideInAnimation = (
  // #docregion style-view
  trigger("routeAnimations", [
    transition("HomePage <=> AboutPage", [
      style({ position: "relative" }),
      query(":enter, :leave", [
        style({
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%"
        })
      ]),
      // #enddocregion style-view
      // #docregion query
      query(":enter", [style({ left: "-100%" })], { optional: true }),
      query(":leave", animateChild(), { optional: true }),
      group([
        query(":leave", [animate("300ms ease-out", style({ left: "100%" }))], { optional: true }),
        query(":enter", [animate("300ms ease-out", style({ left: "0%" }))], { optional: true })
      ])
    ]),
    transition("* <=> *", [
      style({ position: "relative" }),
      query(":enter, :leave", [
        style({
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%"
        })
      ], { optional: true }),
      query(":enter", [style({ left: "-100%" })], { optional: true }),
      query(":leave", animateChild(), { optional: true }),
      group([
        query(":leave", [animate("200ms ease-out", style({ left: "100%", opacity: 0 }))], {
          optional: true
        }),
        query(":enter", [animate("300ms ease-out", style({ left: "0%" }))], { optional: true }),
        query("@*", animateChild(), { optional: true })
      ])
    ])
    // #enddocregion query
  ])
);

export {
  transitionAnimation,
  slideInAnimation
};
//# sourceMappingURL=chunk-5DG76NU4.js.map
