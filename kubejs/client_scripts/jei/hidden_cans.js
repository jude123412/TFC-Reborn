JEIEvents.hideItems((event) => {
    event.hide(Item.of("forestry:can"));
    event.hide(Item.of("forestry:capsule"));
    event.hide(Item.of("forestry:refractory"));
});

JEIEvents.addItems((event) => {
    event.add(Item.of("forestry:can"));
    event.add(Item.of("forestry:capsule"));
    event.add(Item.of("forestry:refractory"));
});
