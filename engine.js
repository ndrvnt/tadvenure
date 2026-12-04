const SAVESTATENAME = "SALVATAGGIO"
class ENGINE {
	state = {}
	command
	screen

	init = () => {
		document.querySelector("#action").addEventListener("click", this.action);
		this.command = document.querySelector("#command");
		this.screen = document.querySelector("#screen");
		if (this.load()) {
			//nothing to load
			this.state.room = "0";
			this.state.map = data;
			this.state.inventary = {};
			this.room();
		}
	}

	action = () => {
		console.log(this.command.value)
		let CMD = this.command.value.toString().toUpperCase().split(" ")
		switch (CMD[0]) {
			case "DEBUG": console.log(this.state); break;
			case "N":
			case "S":
			case "W":
			case "E":
				if (this.state.map[this.state.room].exit[CMD[0]]) {
					this.state.room = this.state.map[this.state.room].exit[CMD[0]];
					this.room();
				}
				break;
		}
		this.command.value = "";
	}

	write = (STRINGA) => {
		let tmp = document.createElement("p");
		tmp.innerHTML = STRINGA;
		while (this.screen.lastElementChild) {
			this.screen.removeChild(this.screen.lastElementChild);
		}
		this.screen.appendChild(tmp);
	}

	room() { this.write(this.state.map[this.state.room].description); }

	load = () => {
		if (localStorage.getItem(SAVESTATENAME) != null) {
			this.state = JSON.parse(localStorage.getItem(SAVESTATENAME));
			this.room();
			return false;
		} else {
			//always start from first room
			return true;
		}
	}
	save = () => { localStorage.setItem(SAVESTATENAME, JSON.stringify(state)); }
	clear = () => { localStorage.clear(); }
}

(function init() {
	new ENGINE().init();
})()