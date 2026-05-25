const r = require('raylib')

r.InitWindow(800, 450, "Raylib")
r.InitAudioDevice();
r.SetTargetFPS(60)

const CENTER_X = r.GetScreenWidth() / 2;
const CENTER_Y = r.GetScreenHeight() / 2;


const pluck = r.LoadSound('./pluck.mp3')


const btn = {
    x: CENTER_X,
    y: CENTER_Y,
    radius: 50
}

const txt = {
    txtString: '0',
    fontSize: 20,
    textWidth: 0
}

let clicks = 0;

const ButtonCircle = () => r.DrawCircle(btn.x, btn.y, btn.radius, r.BLACK)

while (!r.WindowShouldClose()) {
    txt.textWidth = r.MeasureText(txt.txtString, txt.fontSize)
    const mousePos = r.GetMousePosition();
    const isButtonHovering = r.CheckCollisionPointCircle(mousePos, { x: btn.x, y: btn.y }, btn.radius)

    if (isButtonHovering && r.IsMouseButtonPressed(0)) {
        clicks++;
        txt.txtString = clicks.toString();
        r.PlaySound(pluck);
    }

    r.BeginDrawing()

    r.ClearBackground(r.RAYWHITE)
    r.DrawText(txt.txtString, CENTER_X - (txt.textWidth / 2), 100, 20, r.RED)
    ButtonCircle()
    r.EndDrawing()
}

r.CloseWindow()