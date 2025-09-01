import { Dialog } from "./retroui/Dialog";
import { Button } from "./retroui/Button";
import { Text } from "./retroui/Text";
import { useEffect, useState } from "react";
import { EventBus } from "../game/EventBus";

export function DialogTest() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		EventBus.on("open-dialog", () => {
			setOpen(true);
		});

		return () => {
			EventBus.off("open-dialog");
		};
	}, []);

	return (
		<>
			<Button onClick={() => setOpen(true)}>Open Dialog</Button>
			<Dialog open={open} onOpenChange={setOpen}>
				<Dialog.Content>
					<Dialog.Header>
						<Text as="h5">Confirm your action?</Text>
					</Dialog.Header>
					<section className="flex flex-col gap-4 p-4">
						<section className="text-xl">
							<p>Are you sure you want to delete this item?</p>
							<p>This action cannout be undone.</p>
						</section>
						<section className="flex w-full justify-end">
							<Dialog.Trigger asChild>
								<Button>Confirm</Button>
							</Dialog.Trigger>
						</section>
					</section>
				</Dialog.Content>
			</Dialog>
		</>
	);
}
