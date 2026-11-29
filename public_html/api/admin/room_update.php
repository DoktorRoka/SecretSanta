<?php
declare(strict_types=1);

require __DIR__ . '/../../app/bootstrap.php';

require_method('POST');
$room = require_room_admin();
check_csrf();
$data = json_body();

if ($room['status'] !== 'open') {
    fail(409, 'ROOM_CLOSED', 'После жеребьёвки бюджет менять нельзя');
}

$budget = v_budget($data);
$db = db();
$roomId = (int)$room['id'];

// Условие «комната открыта» в самом UPDATE — иначе между проверкой и
// записью могла пройти жеребьёвка.
$stmt = $db->prepare(
    'UPDATE rooms SET budget_min = :min, budget_max = :max
       WHERE id = :id AND status = \'open\''
);
$stmt->execute([
    ':min' => $budget['min'],
    ':max' => $budget['max'],
    ':id' => $roomId,
]);

$stmt = $db->prepare('SELECT status, budget_min, budget_max FROM rooms WHERE id = :id');
$stmt->execute([':id' => $roomId]);
$fresh = $stmt->fetch();
if ($fresh === false) {
    fail(404, 'NOT_FOUND', 'Комната не найдена');
}
if ($fresh['status'] !== 'open') {
    fail(409, 'ROOM_CLOSED', 'После жеребьёвки бюджет менять нельзя');
}

ok(['room' => ['budget' => room_budget_payload($fresh)]]);