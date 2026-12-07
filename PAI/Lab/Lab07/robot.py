'''
Robot controller -- EXTENDED for Lab Task 1 (five action commands).

Action codes (3 bits each, one code per sensor combination):
    000 = 0  do nothing
    001 = 1  move forward
    010 = 2  move back          <-- NEW action added for Lab Task 1
    011 = 3  turn left
    100 = 4  turn right
    101, 110, 111 (5, 6, 7) are unused and are decoded as "do nothing".

Because 5 actions do not fit in 2 bits (2^2 = 4 < 5 <= 2^3 = 8), each
action is stored in 3 bits, so the chromosome is 64 x 3 = 192 bits long
(it was 64 x 2 = 128 bits for the original four actions).

Headings: 0 is north, 1 is east, 2 is south, 3 is west.
'''
from world import World


class Robot:

    ''' Initialize a robot with controller '''
    def __init__(self, sensorActions, world, maxMoves):
        self.sensorActions = self.calcSensorActions(sensorActions)
        self.world = world
        startPos = self.world.getStartPosition()
        self.xPosition = startPos[0]
        self.yPosition = startPos[1]
        self.sensorVal = -1
        self.heading = 1
        self.maxMoves = maxMoves
        self.moves = 0
        self.route = []
        self.route.append(startPos)

    ''' Runs the robot's actions based on sensor inputs '''
    def run(self):
        while True:
            self.moves += 1

            # Break if the robot stops moving
            if self.getNextAction() == 0:
                return

            # Break if we reach a maximum number of moves
            if self.moves > self.maxMoves:
                return

            # Run action
            self.makeNextAction()

    ''' Move one step. direction = +1 moves forward (way robot faces),
        direction = -1 moves back (opposite to the way robot faces). '''
    def step(self, direction):
        currentX = self.xPosition
        currentY = self.yPosition

        # Move depending on current direction
        if 0 == self.heading:      # north
            self.yPosition += -1 * direction
        elif 1 == self.heading:    # east
            self.xPosition += 1 * direction
        elif 2 == self.heading:    # south
            self.yPosition += 1 * direction
        elif 3 == self.heading:    # west
            self.xPosition += -1 * direction

        # Keep robot inside the maze
        if self.yPosition < 0:
            self.yPosition = 0
        if self.yPosition > self.world.getMaxY():
            self.yPosition = self.world.getMaxY()
        if self.xPosition < 0:
            self.xPosition = 0
        if self.xPosition > self.world.getMaxX():
            self.xPosition = self.world.getMaxX()

        # We can't move here (wall) -- revert to previous position
        if self.world.isWall(self.xPosition, self.yPosition) == True:
            self.xPosition = currentX
            self.yPosition = currentY
        else:
            if currentX != self.xPosition or currentY != self.yPosition:
                self.route.append(self.getPosition())

    ''' Runs the next action '''
    def makeNextAction(self):
        action = self.getNextAction()

        if action == 1:
            # Move forward
            self.step(+1)
        elif action == 2:
            # Move back (NEW)
            self.step(-1)
        elif action == 3:
            # Turn left
            self.heading = (self.heading + 3) % 4
        elif action == 4:
            # Turn right
            self.heading = (self.heading + 1) % 4

        # Reset sensor value
        self.sensorVal = -1

    ''' Get next action depending on sensor mapping '''
    def getNextAction(self):
        return self.sensorActions[self.getSensorValue()]

    ''' Calculate robot's sensor value '''
    def getSensorValue(self):
        # If sensor value has already been calculated
        if self.sensorVal > -1:
            return self.sensorVal

        frontSensor = frontLeftSensor = frontRightSensor = \
            leftSensor = rightSensor = backSensor = False

        # Find which sensors have been activated
        if self.getHeading() == 0:
            frontSensor = self.world.isWall(self.xPosition, self.yPosition - 1)
            frontLeftSensor = self.world.isWall(self.xPosition - 1, self.yPosition - 1)
            frontRightSensor = self.world.isWall(self.xPosition + 1, self.yPosition - 1)
            leftSensor = self.world.isWall(self.xPosition - 1, self.yPosition)
            rightSensor = self.world.isWall(self.xPosition + 1, self.yPosition)
            backSensor = self.world.isWall(self.xPosition, self.yPosition + 1)
        elif self.getHeading() == 1:
            frontSensor = self.world.isWall(self.xPosition + 1, self.yPosition)
            frontLeftSensor = self.world.isWall(self.xPosition + 1, self.yPosition - 1)
            frontRightSensor = self.world.isWall(self.xPosition + 1, self.yPosition + 1)
            leftSensor = self.world.isWall(self.xPosition, self.yPosition - 1)
            rightSensor = self.world.isWall(self.xPosition, self.yPosition + 1)
            backSensor = self.world.isWall(self.xPosition - 1, self.yPosition)
        elif self.getHeading() == 2:
            frontSensor = self.world.isWall(self.xPosition, self.yPosition + 1)
            frontLeftSensor = self.world.isWall(self.xPosition + 1, self.yPosition + 1)
            frontRightSensor = self.world.isWall(self.xPosition - 1, self.yPosition + 1)
            leftSensor = self.world.isWall(self.xPosition + 1, self.yPosition)
            rightSensor = self.world.isWall(self.xPosition - 1, self.yPosition)
            backSensor = self.world.isWall(self.xPosition, self.yPosition - 1)
        else:
            frontSensor = self.world.isWall(self.xPosition - 1, self.yPosition)
            frontLeftSensor = self.world.isWall(self.xPosition - 1, self.yPosition + 1)
            frontRightSensor = self.world.isWall(self.xPosition - 1, self.yPosition - 1)
            leftSensor = self.world.isWall(self.xPosition, self.yPosition + 1)
            rightSensor = self.world.isWall(self.xPosition, self.yPosition - 1)
            backSensor = self.world.isWall(self.xPosition + 1, self.yPosition)

        # Calculate sensor value
        sensorVal = 0
        if frontSensor == True:
            sensorVal += 1
        if frontLeftSensor == True:
            sensorVal += 2
        if frontRightSensor == True:
            sensorVal += 4
        if leftSensor == True:
            sensorVal += 8
        if rightSensor == True:
            sensorVal += 16
        if backSensor == True:
            sensorVal += 32
        self.sensorVal = sensorVal
        return sensorVal

    ''' Map robot's sensor data to actions from binary string.
        EXTENDED: each action now uses 3 bits (was 2 bits), and the
        unused codes 5, 6, 7 are decoded as 0 (do nothing). '''
    def calcSensorActions(self, sensorActionsStr):
        # How many actions are there?
        numActions = int(len(sensorActionsStr) / 3)
        sensorActions = [None] * numActions

        # Loop through actions
        for sensorValue in range(numActions):
            # Get sensor action (3 bits: b*4 + b*2 + b)
            sensorAction = 0
            if sensorActionsStr[sensorValue * 3] == 1:
                sensorAction += 4
            if sensorActionsStr[sensorValue * 3 + 1] == 1:
                sensorAction += 2
            if sensorActionsStr[sensorValue * 3 + 2] == 1:
                sensorAction += 1

            # Unused codes (5, 6, 7) mean "do nothing"
            if sensorAction > 4:
                sensorAction = 0

            # Add to sensor-action map
            sensorActions[sensorValue] = sensorAction

        return sensorActions

    ''' Get robot's position '''
    def getPosition(self):
        return [self.xPosition, self.yPosition]

    ''' Get robot's heading '''
    def getHeading(self):
        return self.heading

    ''' Returns robot's complete route around the maze '''
    def getRoute(self):
        return self.route

    ''' Returns route in printable format '''
    def printRoute(self):
        route = ""
        for routeStep in self.route:
            route += "{" + str(routeStep[0]) + "," + str(routeStep[1]) + "}"
        return route
