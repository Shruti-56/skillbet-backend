// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract SkillBet {
    struct Competition {
        uint256 id;
        address organizer;
        uint256 entryFee;
        address[] players;
        bool isActive;
        address winner;
        uint256 prizePool;
    }

    uint256 public compCount;
    mapping(uint256 => Competition) public competitions;

    event CompetitionCreated(uint256 compId, uint256 entryFee);
    event PlayerJoined(uint256 compId, address player);
    event WinnerDeclared(uint256 compId, address winner, uint256 prize);

    // Create a new competition
    function createCompetition(uint256 _entryFee) external {
        compCount++;
        Competition storage comp = competitions[compCount];
        comp.id = compCount;
        comp.organizer = msg.sender;
        comp.entryFee = _entryFee;
        comp.isActive = true;
        comp.winner = address(0);
        comp.prizePool = 0;

        emit CompetitionCreated(compCount, _entryFee);
    }

    // Join competition by staking entry fee
    function joinCompetition(uint256 _compId) external payable {
        Competition storage comp = competitions[_compId];
        require(comp.isActive, "Competition not active");
        require(msg.value == comp.entryFee, "Incorrect entry fee");

        comp.players.push(msg.sender);
        comp.prizePool += msg.value;

        emit PlayerJoined(_compId, msg.sender);
    }

    // Organizer/system declares winner
    function declareWinner(uint256 _compId, address _winner) external {
        Competition storage comp = competitions[_compId];
        require(comp.isActive, "Already closed");
        require(msg.sender == comp.organizer, "Only organizer");

        comp.isActive = false;
        comp.winner = _winner;

        payable(_winner).transfer(comp.prizePool);

        emit WinnerDeclared(_compId, _winner, comp.prizePool);
    }

    // Get competition details
    function getCompetition(uint256 _compId) external view returns (
        uint256 id,
        address organizer,
        uint256 entryFee,
        address[] memory players,
        bool isActive,
        address winner,
        uint256 prizePool
    ) {
        Competition storage comp = competitions[_compId];
        return (
            comp.id,
            comp.organizer,
            comp.entryFee,
            comp.players,
            comp.isActive,
            comp.winner,
            comp.prizePool
        );
    }
}
