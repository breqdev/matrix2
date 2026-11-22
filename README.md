# LED Matrix Wall Sign

## Weather ([OpenWeatherMap](https://openweathermap.org/))

![](previews/weather.png)

## MBTA ([General Transit Feed Specification](https://gtfs.org/documentation/overview/))

![](previews/mbta.png)

## BlueBikes ([General Bikeshare Feed Specification](https://gbfs.org/))

![](previews/bluebikes.png)

## Make a Fish ([makea.fish](http://makea.fish/))

![](previews/fish.png)

# Development

Install the prerequisites for your platform:

## MacOS

```bash
./scripts/setup_brew.sh
```

## Other

Optionally install [uv](https://docs.astral.sh/uv/getting-started/installation/), (and [bun](https://bun.com/docs/installation) if you plan to work on matter support), then set up a virtual environment and install the requirements:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
# or
uv sync
```

## Configuration & Usage

Set up your configuration in matrix.toml

```bash
cp matrix.example.toml matrix.toml
# Edit matrix.toml with your preferred text editor, you'll need to at least add credentials for the services you want to use
```

Run with:

```bash
uv run main.py --simulate
# or
python3 main.py --simulate
```

# Matter pairing

To set up (or fix) Matter pairing, run the following command from the `matter` subdirectory (changing the path to your JavaScript runtime as appropriate):

```bash
pi@matrix2:~/matrix2/matter $ sudo /home/pi/.bun/bin/bun run start --storage-clear --log-level=info
```

It will print the QR code to the terminal that you can scan for pairing! From here, you can commission your device with your hub(s) as desired. It should respond to commands but nothing will happen on the screen. Once done, Ctrl+C to exit this and run the app normally.
